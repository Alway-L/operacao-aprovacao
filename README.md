# Missão Farda

Simulados, provas completas e área de estudos para os concursos de Guarda Municipal de Fortaleza, PMCE, PCCE, PF e PRF.

- Login com Google e sincronização via Firebase (Auth + Firestore)
- Banco de questões em `banco.json` (questões inéditas no estilo das bancas)
- Funciona offline e pode ser instalado como app (PWA)

Desenvolvido por Alway-L | Todos os direitos reservados.

## App Android (APK)

O workflow `.github/workflows/apk.yml` compila o app a cada mudança na pasta `android/` (ou manualmente em Actions > Gerar APK Android > Run workflow) e publica em Releases.

Download direto: https://github.com/Alway-L/operacao-aprovacao/releases/latest/download/operacao-aprovacao.apk

O app é uma Trusted Web Activity: abre o site no motor do Chrome, por isso o login Google funciona.

### Assinatura fixa

Crie o segredo `KEYSTORE_PASSWORD` em Settings > Secrets and variables > Actions, com uma senha sua de pelo menos 6 caracteres. Na primeira execução com o segredo, o workflow gera a chave, guarda-a criptografada (AES-256) em `android/release.jks.enc` e grava a impressão digital em `android/fingerprint.txt`. Sem o segredo, o APK sai com uma chave temporária.

Para abrir em tela cheia, o domínio `alway-l.github.io` publica `/.well-known/assetlinks.json` com a impressão digital dessa chave.
