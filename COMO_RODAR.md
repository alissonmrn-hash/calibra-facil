# Como Rodar o Calibra Fácil

## 1. Instalar Node.js

Baixe e instale em: https://nodejs.org (versão LTS recomendada)

## 2. Instalar dependências

Abra o PowerShell nesta pasta e execute:

```
npm install
```

## 3. Instalar o Expo Go no celular

- Android: https://play.google.com/store/apps/details?id=host.exp.exponent
- iPhone: https://apps.apple.com/app/expo-go/id982107779

## 4. Adicionar a logo da Águia

Substitua o arquivo `assets/logo.png` pela logo oficial em formato PNG.
- Tamanho recomendado: 512×512 px (fundo transparente ou preto)
- Para ícone do app: `assets/icon.png` (1024×1024 px)
- Para splash screen: `assets/splash.png` (1284×2778 px, fundo preto)
- Para ícone adaptativo Android: `assets/adaptive-icon.png` (1024×1024 px, fundo transparente)

## 5. Rodar o app

```bash
npx expo start
```

Escaneie o QR Code com o Expo Go no celular (Android) ou com a câmera (iPhone).

## 6. Build para distribuição

Para gerar um APK (Android):
```bash
npx eas build -p android --profile preview
```

Requer conta gratuita em https://expo.dev
