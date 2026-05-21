# JUSTIFIKISI Mobile (Flutter)

Este é o projeto mobile completo do JUSTIFIKISI para iOS e Android.

## Pré-requisitos

1. [Flutter SDK](https://docs.flutter.dev/get-started/install) instalado.
2. Ambiente configurado para iOS (Xcode) e/ou Android (Android Studio).
3. Projeto Firebase configurado.

## Configuração do Firebase

O arquivo `lib/main.dart` já contém as credenciais básicas do seu projeto, mas para que funcione corretamente nas plataformas nativas, você deve realizar os seguintes passos:

### Android
1. Registre seu app no console Firebase com o ID de pacote: `com.justifikisi.projweto`.
2. Baixe o arquivo `google-services.json`.
3. Coloque-o em `android/app/google-services.json`.

### iOS
1. Registre seu app no console Firebase.
2. Baixe o arquivo `GoogleService-Info.plist`.
3. Adicione-o ao projeto via Xcode na pasta `Runner`.

## Como Executar

1. Abra o diretório `mobile` no seu terminal.
2. Execute o comando para baixar as dependências:
   ```bash
   flutter pub get
   ```
3. Execute o app em um emulador ou dispositivo físico:
   ```bash
   flutter run
   ```

## Funcionalidades Implementadas

- **Autenticação**: Google Sign-In e Email/Senha via Firebase Auth.
- **Dashboard**: Visualização de documentos recentes salvos no Firestore.
- **IA Jurídica**: Integração com Gemini API (`google_generative_ai`) para geração de petições, contratos e notificações.
- **Persistência**: Salvamento automático de documentos gerados no Cloud Firestore.
- **Design M3**: Interface moderna com suporte a tema claro e escuro.

## Estrutura do Projeto

- `lib/main.dart`: Ponto de entrada e configuração.
- `lib/services/ai_service.dart`: Lógica de integração com a API Gemini.
- `lib/screens/`: Telas da aplicação (Login, Dashboard, Criador).
- `lib/models/`: Modelos de dados.
- `lib/theme/`: Configurações de cores e fontes (Material 3).
