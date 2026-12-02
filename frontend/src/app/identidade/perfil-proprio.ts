import { Unidade } from '../catalogo/modelos';

export interface MinhaConta {
  nome: string | null;
  telefone: string | null;
  email: string;
  emailVerificado: boolean;
  perfil: string;
  criadoEm: string;
  versao: number;
  unidades: Unidade[];
}

export const PERFIL_PROPRIO = '/api/v1/me/perfil';
