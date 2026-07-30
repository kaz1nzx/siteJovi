// ATENÇÃO, PROFESSOR: este arquivo contém 10 erros intencionais de TypeScript.
// O Vite em modo desenvolvimento transpila o código sem executar a checagem completa de tipos.
// Já o comando npm run build executa o TypeScript antes de gerar a versão de produção.

export type BuildChallengeData = {
  version: string
  visitors: number
  published: boolean
  tags: string[]
  rating: number
  owner: { name: string; age: number }
  colors: [string, string]
  onVisit: () => void
  birthYear: number
  weight: number
}

export const buildChallengeData: BuildChallengeData = {
  version: '2.0',
  visitors: 1200,
  published: true, 
  tags: ['jovi', '2026', 'berna'], 
  rating: 1.5, 
  owner: { name: 'André', age: 30 }, 
  colors: ['preto', 'branco'], 
  onVisit: () => console.log('Acesso registrado') ,
  birthYear: 2010, 
  weight: 75.5,
}

