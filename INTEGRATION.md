# WorkWell Mobile - Integração com API

## Configuração

### 1. Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

### 2. Configurações da API

A API está hospedada no Azure:
- **URL Base**: `https://webapp-workwell-558424.azurewebsites.net/api/v1`
- **Swagger**: `https://webapp-workwell-558424.azurewebsites.net/swagger`

## Endpoints Integrados

### Autenticação (`/Auth`)

- **POST `/Auth/login`** - Login
  ```json
  {
    "email": "usuario@exemplo.com",
    "senha": "senha123"
  }
  ```

- **POST `/Auth/register`** - Registro
  ```json
  {
    "nome": "Nome do Usuário",
    "email": "usuario@exemplo.com",
    "senha": "senha123",
    "empresaId": 1
  }
  ```

- **POST `/Auth/refresh`** - Refresh token
  ```json
  {
    "refreshToken": "token-aqui"
  }
  ```

### Check-ins (`/CheckIns`)

- **GET `/CheckIns/me`** - Listar meus check-ins
- **POST `/CheckIns`** - Criar check-in
  ```json
  {
    "dataCheckin": "2025-11-23T18:00:00Z",
    "nivelStress": 5,
    "horasTrabalhadas": 8,
    "horasSono": 7,
    "sentimento": "Felicidade",
    "observacoes": "Dia produtivo"
  }
  ```

- **GET `/CheckIns/{id}`** - Buscar check-in por ID
- **GET `/CheckIns/me/statistics`** - Estatísticas dos check-ins

### Predição de Burnout (`/Burnout`)

- **GET `/Burnout/predict/me`** - Predição de burnout para o usuário logado
- **GET `/Burnout/predict/{userId}`** - Predição para usuário específico (admin)
- **POST `/Burnout/train-model`** - Treinar modelo (admin)

### AI Assistant (`/AIAssistant`)

- **POST `/AIAssistant/chat`** - Chat com IA
  ```json
  {
    "message": "Olá, como posso melhorar meu bem-estar?",
    "history": []
  }
  ```

- **POST `/AIAssistant/recommendations`** - Recomendações personalizadas
- **POST `/AIAssistant/analyze-sentiment`** - Análise de sentimento

## Mapeamento de Dados

### Mood/Stress

O app mobile usa `mood` (0-100, onde maior é melhor), enquanto a API usa `nivelStress` (0-10, onde menor é melhor):

```typescript
// Converter mood para stress
const nivelStress = Math.round((100 - mood) / 10);

// Converter stress para mood
const mood = Math.round(100 - (nivelStress * 10));
```

### Sentimentos

Mapeamento de mood para sentimento:
- `mood > 70` → "Felicidade"
- `40 < mood ≤ 70` → "Neutro"
- `mood ≤ 40` → "Tristeza"

## Autenticação

O app usa **Bearer Token** no header:

```typescript
Authorization: Bearer {token}
```

O token é automaticamente adicionado pelo `axios interceptor` em [`src/services/api/client.ts`](./src/services/api/client.ts).

### Refresh Token

Quando o token expira (401), o app automaticamente:
1. Tenta fazer refresh usando `/Auth/refresh`
2. Atualiza o token no SecureStore
3. Retenta a requisição original
4. Se falhar, faz logout e redireciona para login

## Modo Mock

Para desenvolvimento sem backend:

```env
EXPO_PUBLIC_USE_MOCKS=true
```

Credenciais mock:
- Email: `demo@workwell.com`
- Senha: `workwell123`

## Teste da Integração

1. Configure o `.env` com a URL da API
2. Defina `EXPO_PUBLIC_USE_MOCKS=false`
3. Inicie o app: `npm start`
4. Faça login ou registre um novo usuário
5. Teste criando check-ins e visualizando estatísticas

## Troubleshooting

### Erro 401 (Unauthorized)

- Verifique se o token está sendo enviado no header
- Confira se o token não expirou
- Teste fazer login novamente

### Erro de CORS

Se estiver rodando em web, certifique-se de que a API permite requisições da origem do Expo.

### Timeout

Aumente o timeout no `client.ts` se a API for lenta:

```typescript
const client = axios.create({
  baseURL: ENV.apiUrl,
  timeout: 30000, // 30 segundos
});
```

## Próximos Passos

- [ ] Implementar decodificação do JWT para extrair dados do usuário
- [ ] Adicionar suporte para WebSocket (notificações em tempo real)
- [ ] Implementar cache offline com AsyncStorage
- [ ] Adicionar retry logic para requisições falhadas
