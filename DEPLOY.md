# Guia de Deploy - WorkWell Mobile

## Pré-requisitos

1. Conta no Expo (https://expo.dev)
2. Conta no Firebase (https://firebase.google.com)
3. EAS CLI instalado globalmente

## Passo 1: Instalar EAS CLI

```bash
npm install -g eas-cli
```

## Passo 2: Login no Expo

```bash
eas login
```

## Passo 3: Configurar o Projeto EAS

```bash
cd workwell-mobile
eas build:configure
```

Isso vai criar o `eas.json` (já criado) e configurar o projeto.

## Passo 4: Obter o Project ID do EAS

Após executar `eas build:configure`, o Expo vai gerar um Project ID. Você precisa adicionar esse ID no `app.json`:

```json
"extra": {
  "eas": {
    "projectId": "seu-project-id-aqui"
  }
}
```

## Passo 5: Configurar Variáveis de Ambiente (Opcional)

Se você quiser definir variáveis de ambiente no build, crie um arquivo `.env.production` ou configure no EAS:

```bash
eas secret:create --scope project --name EXPO_PUBLIC_API_URL --value "https://webapp-workwell-558424.azurewebsites.net/api/v1"
eas secret:create --scope project --name EXPO_PUBLIC_USE_MOCKS --value "false"
```

Ou configure no dashboard do Expo: https://expo.dev/accounts/[seu-usuario]/projects/workwell-mobile/secrets

## Passo 6: Fazer o Build para Android

```bash
eas build --platform android --profile production
```

Isso vai:
- Fazer upload do código para o EAS
- Compilar o app Android
- Gerar um APK ou AAB

**Nota:** Para Firebase App Distribution, você precisa de um APK, não AAB. O `eas.json` já está configurado para gerar APK.

## Passo 7: Aguardar o Build

O build pode levar 10-20 minutos. Você pode acompanhar o progresso em:
- Terminal (se executou o comando)
- Dashboard do Expo: https://expo.dev/accounts/[seu-usuario]/projects/workwell-mobile/builds

## Passo 8: Baixar o APK

Após o build completar, você pode baixar o APK:
- Pelo link fornecido no terminal
- Pelo dashboard do Expo

## Passo 9: Configurar Firebase App Distribution

### 9.1. Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### 9.2. Login no Firebase

```bash
firebase login
```

### 9.3. Inicializar Firebase App Distribution (se ainda não fez)

```bash
firebase init appdistribution
```

### 9.4. Publicar no Firebase App Distribution

```bash
firebase appdistribution:distribute caminho/para/seu/app.apk \
  --app SEU_APP_ID \
  --groups "testers" \
  --release-notes "Versão 1.0.0 - WorkWell Mobile"
```

**Onde encontrar o APP_ID:**
1. Acesse Firebase Console: https://console.firebase.google.com
2. Selecione seu projeto
3. Vá em "App Distribution" no menu lateral
4. O App ID estará visível na página

### 9.5. Adicionar Testers

No Firebase Console:
1. Vá em "App Distribution" > "Testers & Groups"
2. Crie um grupo chamado "testers" (ou use o padrão)
3. Adicione o email do professor como tester
4. Envie o convite

## Passo 10: Configurar Variáveis de Build (Commit Hash)

Para que a tela "Sobre o App" mostre o commit hash corretamente, você precisa definir a variável de ambiente no build:

```bash
eas secret:create --scope build --name EXPO_PUBLIC_COMMIT_HASH --value "$(git rev-parse HEAD)"
```

Ou configure manualmente no dashboard do Expo antes de fazer o build.

## Alternativa: Build Local (mais rápido para testes)

Se você quiser fazer um build local (requer Android SDK):

```bash
eas build --platform android --profile production --local
```

## Comandos Úteis

```bash
# Ver builds anteriores
eas build:list

# Ver detalhes de um build
eas build:view [BUILD_ID]

# Cancelar um build em andamento
eas build:cancel [BUILD_ID]

# Ver status do projeto
eas project:info
```

## Troubleshooting

### Erro: "No EAS project ID found"
Execute: `eas build:configure` novamente

### Erro: "Authentication required"
Execute: `eas login`

### Build falha
Verifique os logs no dashboard do Expo para mais detalhes

### APK não instala
Verifique se o dispositivo permite instalação de fontes desconhecidas (Android Settings > Security)

## Próximos Passos Após Deploy

1. ✅ Build concluído
2. ✅ APK baixado
3. ✅ Publicado no Firebase App Distribution
4. ✅ Professor adicionado como tester
5. ✅ Testar o app instalado
6. ✅ Verificar se a tela "Sobre o App" mostra o commit hash correto

