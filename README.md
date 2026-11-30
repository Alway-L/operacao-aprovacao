# Operação Aprovação

Simulados, provas completas e área de estudos para os concursos de Guarda Municipal de Fortaleza, PMCE, PCCE, PF e PRF.

- Login com Google e sincronização via Firebase (Auth + Firestore)
- Banco de questões em `banco.json` (questões inéditas no estilo das bancas)
- Funciona offline e pode ser instalado como app (PWA)

## App Android (APK)

O workflow `.github/workflows/apk.yml` compila o app a cada mudança na pasta `android/` (ou manualmente em Actions > Gerar APK Android > Run workflow) e publica em Releases.

Download direto: https://github.com/Alway-L/operacao-aprovacao/releases/latest/download/operacao-aprovacao.apk

O app é uma Trusted Web Activity: abre o site no motor do Chrome, por isso o login Google funciona.

### Assinatura fixa (opcional)

Sem configuração, cada versão é assinada com uma chave temporária (para atualizar, desinstale a anterior; o progresso fica salvo na conta Google). Para atualizar por cima, crie em Settings > Secrets and variables > Actions: `KEYSTORE_BASE64` (keystore em base64), `KEYSTORE_PASSWORD` e `KEY_ALIAS`.
