# Deploy Rápido - WorkWell Mobile

## Passo a Passo Rápido

### 1. Instalar EAS CLI
```bash
npm install -g eas-cli
```

### 2. Login no Expo
```bash
eas login
```

### 3. Configurar Projeto (primeira vez)
```bash
cd workwell-mobile
eas build:configure
```

**IMPORTANTE**: Após executar, copie o `projectId` gerado e adicione no `app.json`:
```json
"extra": {
  "eas": {
    "projectId": "cole-o-id-aqui"
  }
}
```

### 4. Obter Commit Hash (para a tela Sobre)
```bash
git rev-parse HEAD
```

Copie o hash e configure como variável de ambiente no EAS:
```bash
eas secret:create --scope build --name EXPO_PUBLIC_COMMIT_HASH --value "seu-hash-aqui"
```

Ou configure no dashboard: https://expo.dev/accounts/[seu-usuario]/projects/workwell-mobile/secrets

### 5. Fazer Build Android (APK)
```bash
eas build --platform android --profile production
```

Aguarde 10-20 minutos. O build será feito na nuvem.

### 6. Baixar o APK
Após o build completar:
- Link será exibido no terminal
- Ou acesse: https://expo.dev/accounts/[seu-usuario]/projects/workwell-mobile/builds

### 7. Publicar no Firebase App Distribution

#### 7.1. Instalar Firebase CLI
```bash
npm install -g firebase-tools
```

#### 7.2. Login no Firebase
```bash
firebase login
```

#### 7.3. Publicar APK
```bash
firebase appdistribution:distribute caminho/para/app.apk \
  --app SEU_APP_ID \
  --groups "testers" \
  --release-notes "WorkWell Mobile v1.0.0 - Build de produção"
```

**Onde encontrar APP_ID:**
1. Acesse: https://console.firebase.google.com
2. Selecione seu projeto
3. Vá em "App Distribution"
4. O App ID estará na página

### 8. Adicionar Professor como Tester

1. Acesse Firebase Console > App Distribution > Testers & Groups
2. Crie grupo "testers" (ou use o padrão)
3. Adicione email do professor
4. Envie convite

## Comandos Úteis

```bash
# Ver builds
eas build:list

# Ver detalhes de um build
eas build:view [BUILD_ID]

# Cancelar build
eas build:cancel [BUILD_ID]

# Ver informações do projeto
eas project:info
```

## Troubleshooting

**Erro: "No EAS project ID found"**
```bash
eas build:configure
```

**Erro: "Authentication required"**
```bash
eas login
```

**Build falha**
- Verifique logs no dashboard do Expo
- Verifique se todas as dependências estão instaladas
- Verifique se o `app.json` está correto

## Checklist Final

- [ ] EAS CLI instalado
- [ ] Login no Expo feito
- [ ] Projeto configurado (`eas build:configure`)
- [ ] Project ID adicionado no `app.json`
- [ ] Commit hash configurado como secret
- [ ] Build Android concluído
- [ ] APK baixado
- [ ] Firebase CLI instalado
- [ ] Login no Firebase feito
- [ ] APK publicado no Firebase App Distribution
- [ ] Professor adicionado como tester
- [ ] App testado no dispositivo

## Próximos Passos

1. Testar o app instalado
2. Verificar se a tela "Sobre o App" mostra o commit hash
3. Atualizar README.md com:
   - Nomes dos integrantes
   - Link do vídeo do YouTube
   - Descrição da solução

