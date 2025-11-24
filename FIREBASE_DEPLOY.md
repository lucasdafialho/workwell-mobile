# Publicar APK no Firebase App Distribution

## Método 1: Via Interface Web (Recomendado)

### Passo 1: Acessar App Distribution
1. Acesse: https://console.firebase.google.com/u/1/project/workwell-fd9fe/appdistribution
2. Ou no menu lateral do Firebase, procure por "App Distribution"

### Passo 2: Fazer Upload do APK
1. Clique em **"Distribuir release"** ou **"Upload release"**
2. Selecione seu arquivo APK (geralmente está em: `~/.expo/android-app.apk` ou onde você baixou do EAS)
3. Preencha:
   - **Release notes**: "WorkWell Mobile v1.0.0 - Build de produção"
   - **Grupos de testers**: Selecione ou crie um grupo "testers"
4. Clique em **"Distribuir"**

### Passo 3: Adicionar Testers
1. Vá em **"Testers & Groups"** no menu lateral
2. Clique em **"Criar grupo"** ou use o grupo padrão
3. Nome do grupo: `testers`
4. Adicione o email do professor
5. Salve o grupo

### Passo 4: Enviar Convite
1. Volte para **"Releases"**
2. Selecione o release que você acabou de fazer upload
3. Clique em **"Enviar convites"** ou **"Distribute"**
4. Selecione o grupo "testers"
5. Envie os convites

## Método 2: Via Firebase CLI

### Passo 1: Instalar Firebase CLI
```bash
npm install -g firebase-tools
```

### Passo 2: Login no Firebase
```bash
firebase login
```

### Passo 3: Publicar APK
```bash
firebase appdistribution:distribute caminho/para/seu/app.apk \
  --app 1:SEU_APP_ID \
  --groups "testers" \
  --release-notes "WorkWell Mobile v1.0.0 - Build de produção"
```

**Onde encontrar o APP_ID:**
1. Acesse: https://console.firebase.google.com/u/1/project/workwell-fd9fe/appdistribution
2. O App ID estará visível na página (formato: `1:123456789:android:abcdef123456`)

### Passo 4: Criar Grupo de Testers (se necessário)
```bash
firebase appdistribution:testers:add testers email-do-professor@exemplo.com
```

## Localizar o APK do EAS Build

Após o build do EAS completar:

1. **Pelo link do build**: O EAS fornece um link direto para download
2. **Pelo dashboard**: https://expo.dev/accounts/lucas.ffialho/projects/workwell-mobile/builds
3. **Baixar via CLI**:
```bash
eas build:download --platform android --latest
```

O APK será baixado na pasta atual.

## Checklist Final

- [ ] APK baixado do EAS Build
- [ ] Firebase App Distribution acessado
- [ ] APK enviado para o Firebase
- [ ] Grupo "testers" criado
- [ ] Email do professor adicionado ao grupo
- [ ] Release distribuído para o grupo
- [ ] Convites enviados

## Troubleshooting

**Erro: "App not found"**
- Verifique se o app Android foi registrado no Firebase
- Verifique se o package name está correto: `com.workwell.mobile`

**Erro: "Permission denied"**
- Verifique se você tem permissões de administrador no projeto Firebase

**APK não instala no dispositivo**
- Verifique se o dispositivo permite instalação de fontes desconhecidas
- Android: Settings > Security > Unknown sources (ou similar)

