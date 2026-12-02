import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { mensagemErro, moeda } from '../catalogo/modelos';
import { MinhaConta, PERFIL_PROPRIO } from '../identidade/perfil-proprio';
import { SessaoService } from '../identidade/sessao.service';
import { EnderecoPedido } from '../pedidos/modelos';
import { NavegacaoProtegidaService } from '../rotas/navegacao-protegida.service';
import { HlmButton } from '../ui/button';
import { EnderecoCliente, EntregaConfirmada, OrcamentoEntrega } from './modelos';
import { EnderecosService } from './enderecos.service';

@Component({
  selector: 'app-enderecos',
  imports: [FormsModule, NgTemplateOutlet, HlmButton],
  templateUrl: './enderecos.component.html',
  styleUrls: ['../operacao.css', './enderecos-finalizacao.css'],
  styles: `form{display:grid;gap:.75rem}fieldset{min-width:0;display:grid;gap:.75rem}input,button{min-height:48px}input{width:100%}li{margin-block:.5rem}`,
  host: {
    '[class.enderecos-finalizacao]': 'apresentacaoCliente()',
    '[class.enderecos-conta]': 'modoConta()',
    '[class.enderecos-selecao]': 'modoEscolha()',
  },
})
export class EnderecosComponent {
  readonly apresentacaoCliente = input(false);
  readonly unidadeId = input('');
  private readonly campoDescricao = viewChild<ElementRef<HTMLInputElement>>('campoDescricao');
  private readonly dialogoCadastro = viewChild<ElementRef<HTMLDialogElement>>('dialogoCadastro');
  readonly subtotal = input<string | null>(null);
  readonly bloqueado = input(false);
  readonly entrega = output<EntregaConfirmada | null>();
  private readonly sessao = inject(SessaoService);
  private readonly detector = inject(ChangeDetectorRef);
  readonly store = inject(EnderecosService);
  private readonly navegacao = inject(NavegacaoProtegidaService);
  private readonly chave = 'enderecos:' + crypto.randomUUID();
  readonly lista = signal<EnderecoCliente[]>([]);
  protected readonly selecionado = signal<EnderecoCliente | null>(null);
  protected readonly opcoesEntrega = computed(() => {
    const selecionado = this.selecionado();
    const lista = this.lista();
    return selecionado && !lista.some((endereco) => endereco.id === selecionado.id)
      ? [selecionado, ...lista]
      : lista;
  });
  protected readonly cadastroAberto = signal(false);
  readonly pagina = signal(0);
  readonly erro = signal('');
  readonly erroLista = signal('');
  readonly aviso = signal('');
  readonly cotacao = signal<OrcamentoEntrega | null>(null);
  protected readonly carregandoLista = signal(false);
  private readonly cotando = signal(false);
  readonly consultando = computed(() => this.carregandoLista() || this.cotando());
  protected readonly formularioBloqueado = computed(
    () => this.bloqueado() || this.consultando() || this.store.ocupado() || !!this.store.pendente(),
  );
  readonly moeda = moeda;
  readonly campos: {
    chave: keyof EnderecoPedido;
    rotulo: string;
    max: number;
    autocomplete: string;
    opcional?: boolean;
  }[] = [
    {
      chave: 'destinatario',
      rotulo: 'Nome de quem recebe',
      max: 100,
      autocomplete: 'shipping name',
    },
    { chave: 'contato', rotulo: 'Telefone para contato', max: 40, autocomplete: 'shipping tel' },
    { chave: 'cep', rotulo: 'CEP', max: 9, autocomplete: 'shipping postal-code' },
    {
      chave: 'logradouro',
      rotulo: 'Rua ou avenida',
      max: 150,
      autocomplete: 'shipping address-line1',
    },
    { chave: 'numero', rotulo: 'Número', max: 20, autocomplete: 'off' },
    {
      chave: 'complemento',
      rotulo: 'Complemento',
      max: 100,
      autocomplete: 'shipping address-line2',
      opcional: true,
    },
    { chave: 'bairro', rotulo: 'Bairro', max: 100, autocomplete: 'shipping address-line3' },
    { chave: 'cidade', rotulo: 'Cidade', max: 100, autocomplete: 'shipping address-level2' },
    { chave: 'uf', rotulo: 'UF', max: 2, autocomplete: 'shipping address-level1' },
  ];
  endereco = this.vazio();
  descricao = '';
  id: string = crypto.randomUUID();
  versao = 0;
  private geracao = 0;
  private geracaoCotacao = 0;
  private conta = '';
  private perfilEntrega: Pick<MinhaConta, 'nome' | 'telefone'> | null = null;
  protected cadastro = this.enderecoVazio();

  constructor() {
    effect(() => {
      const conta = this.sessao.identidade()?.usuarioId ?? '';
      if (conta === this.conta) return;
      this.conta = conta;
      this.geracao++;
      this.perfilEntrega = null;
      untracked(() => {
        this.dialogoCadastro()?.nativeElement.close();
        this.cadastroAberto.set(false);
        this.cadastro = this.enderecoVazio();
        this.novo();
        this.lista.set([]);
        this.pagina.set(0);
        this.carregandoLista.set(false);
        this.erroLista.set('');
        this.erro.set('');
        this.aviso.set('');
        void this.carregar(0, true);
      });
    });
    effect(() => {
      this.unidadeId();
      this.subtotal();
      untracked(() => this.alterar());
    });
    effect(() =>
      this.navegacao.bloquear(this.chave, this.store.ocupado() || !!this.store.pendente()),
    );
    inject(DestroyRef).onDestroy(() => {
      this.geracao++;
      this.geracaoCotacao++;
      this.navegacao.liberar(this.chave);
    });
  }
  private vazio(): EnderecoPedido {
    return {
      destinatario: this.perfilEntrega?.nome ?? '',
      contato: this.perfilEntrega?.telefone ?? '',
      cep: '',
      logradouro: '',
      numero: '',
      complemento: '',
      bairro: '',
      cidade: '',
      uf: '',
    };
  }
  private enderecoVazio(): EnderecoCliente {
    return {
      id: crypto.randomUUID(),
      versao: 0,
      descricao: '',
      endereco: this.vazio(),
      ativo: true,
    };
  }
  private normalizado(endereco = this.endereco): EnderecoPedido {
    return {
      ...endereco,
      cep: endereco.cep.replace(/\D/g, ''),
      uf: endereco.uf.toUpperCase(),
    };
  }
  modoConta(): boolean {
    return this.apresentacaoCliente() && !this.unidadeId();
  }
  cliente(): boolean {
    return this.sessao.identidade()?.perfil === 'CLIENTE';
  }
  protected modoEscolha(): boolean {
    return this.apresentacaoCliente() && !!this.unidadeId() && this.cliente();
  }
  protected contatoCompleto(): boolean {
    const nome = this.endereco.destinatario?.trim() ?? '';
    const telefone = this.endereco.contato?.trim() ?? '';
    return nome.length > 0 && nome.length <= 100 && telefone.length > 0 && telefone.length <= 40;
  }
  protected selecionarEndereco(id: string): void {
    if (this.selecionado()?.id === id) return;
    const endereco = this.opcoesEntrega().find((opcao) => opcao.id === id);
    if (endereco) this.usar(endereco);
    else this.novo();
    this.erro.set('');
    this.aviso.set('');
  }
  protected abrirCadastro(endereco?: EnderecoCliente): void {
    const dialogo = this.dialogoCadastro()?.nativeElement;
    if (!dialogo || this.formularioBloqueado()) return;
    this.cadastro = endereco ? structuredClone(endereco) : this.enderecoVazio();
    this.erro.set('');
    this.aviso.set('');
    this.cadastroAberto.set(true);
    // O foco inicial do diálogo precisa encontrar os campos do cadastro atual.
    this.detector.detectChanges();
    dialogo.showModal();
  }
  protected fecharCadastro(evento?: Event): void {
    evento?.preventDefault();
    if (this.store.ocupado()) return;
    this.dialogoCadastro()?.nativeElement.close();
    this.cadastroAberto.set(false);
    if (!this.store.pendente()) this.erro.set('');
  }
  protected async aplicarCadastro(salvar: boolean): Promise<void> {
    if (!this.cadastroAberto() || this.formularioBloqueado()) return;
    const entrada = {
      ...this.cadastro,
      endereco: this.normalizado(this.cadastro.endereco),
    };
    if (salvar) {
      this.alterar();
      await this.salvar({ ...entrada, descricao: entrada.descricao.trim() || 'Meu endereço' });
      return;
    }
    this.usar(entrada.versao === 0 ? entrada : { ...entrada, id: crypto.randomUUID(), versao: 0 });
    this.fecharCadastro();
  }
  alterar(): void {
    this.geracaoCotacao++;
    this.cotando.set(false);
    this.cotacao.set(null);
    this.entrega.emit(null);
  }
  novo(focar = false): void {
    this.endereco = this.vazio();
    this.descricao = '';
    this.id = crypto.randomUUID();
    this.versao = 0;
    this.selecionado.set(null);
    this.alterar();
    if (focar && this.modoConta()) this.campoDescricao()?.nativeElement.focus();
  }
  usar(e: EnderecoCliente, focar = false): void {
    if (this.store.pendente()) return;
    this.endereco = structuredClone(e.endereco);
    this.endereco.destinatario ||= this.perfilEntrega?.nome ?? '';
    this.endereco.contato ||= this.perfilEntrega?.telefone ?? '';
    this.descricao = e.descricao;
    this.id = e.id;
    this.versao = e.versao;
    if (this.modoEscolha())
      this.selecionado.set({ ...e, endereco: structuredClone(this.endereco) });
    this.alterar();
    if (focar && this.modoConta()) this.campoDescricao()?.nativeElement.focus();
  }
  async carregar(pagina: number, inicial = false): Promise<void> {
    if (!this.cliente() || pagina < 0 || this.store.ocupado() || this.consultando()) return;
    const geracao = this.geracao;
    const preencherEntrega = inicial && this.modoEscolha();
    this.carregandoLista.set(true);
    this.erroLista.set('');
    try {
      const [enderecos, perfil] = await Promise.allSettled([
        this.sessao.api<EnderecoCliente[]>('/api/v1/clientes/me/enderecos?pagina=' + pagina),
        preencherEntrega
          ? this.sessao.api<Pick<MinhaConta, 'nome' | 'telefone'>>(PERFIL_PROPRIO)
          : Promise.resolve(null),
      ]);
      if (geracao !== this.geracao) return;
      if (enderecos.status === 'fulfilled') {
        this.lista.set(enderecos.value);
        this.pagina.set(pagina);
      } else {
        this.erroLista.set(mensagemErro(enderecos.reason));
      }
      if (preencherEntrega) {
        this.perfilEntrega = perfil.status === 'fulfilled' ? perfil.value : null;
        if (this.lista().length === 1) this.usar(this.lista()[0]);
        else this.novo();
      }
    } finally {
      if (geracao === this.geracao) this.carregandoLista.set(false);
    }
  }
  async calcular(): Promise<void> {
    const subtotal = this.subtotal();
    if (
      subtotal === null ||
      this.formularioBloqueado() ||
      (this.modoEscolha() && (!this.selecionado() || !this.contatoCompleto()))
    )
      return;
    this.alterar();
    const geracao = this.geracaoCotacao;
    this.cotando.set(true);
    this.erro.set('');
    try {
      const endereco = this.normalizado();
      const cotacao = await this.sessao.api<OrcamentoEntrega>(
        '/api/v1/delivery/orcamento',
        'POST',
        { unidadeId: this.unidadeId(), cep: endereco.cep, subtotal },
      );
      if (geracao === this.geracaoCotacao) {
        this.cotacao.set(cotacao);
        this.entrega.emit({ endereco: structuredClone(endereco), orcamento: cotacao });
      }
    } catch (erro) {
      if (geracao === this.geracaoCotacao) this.erro.set(mensagemErro(erro));
    } finally {
      if (geracao === this.geracaoCotacao) this.cotando.set(false);
    }
  }
  async salvar(entrada?: EnderecoCliente): Promise<void> {
    if (!this.cliente() || this.consultando()) return;
    const geracao = this.geracao;
    const body = entrada ?? {
      id: this.id,
      versao: this.versao,
      descricao: this.descricao || 'Meu endereço',
      endereco: this.normalizado(),
      ativo: true,
    };
    this.erro.set('');
    this.aviso.set('');
    try {
      const salvo = await this.store.salvar(body);
      if (geracao !== this.geracao) return;
      if (!salvo.ativo) {
        if (salvo.id === this.id) this.novo();
        this.aviso.set('Endereço removido.');
      } else {
        this.usar(salvo);
        this.aviso.set('Endereço salvo.');
      }
      await this.carregar(this.pagina());
      if (geracao === this.geracao && salvo.id === this.cadastro.id && this.cadastroAberto())
        this.fecharCadastro();
    } catch (erro) {
      if (geracao === this.geracao) this.erro.set(mensagemErro(erro));
    }
  }
  async remover(e: EnderecoCliente): Promise<void> {
    if (this.formularioBloqueado() || !window.confirm('Remover este endereço da sua lista?'))
      return;
    await this.salvar({ ...e, ativo: false });
  }
  async recuperar(): Promise<void> {
    const p = this.store.pendente();
    if (p) await this.salvar(p);
  }
}
