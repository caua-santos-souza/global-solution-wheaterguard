# Integrantes

## Luigi Berzaghi RM: 555516

## Guilherme Pelissari RM: 558445

## Cauã dos santos souza RM: 559093

# WeatherGuard, Sistema de Alerta Climático Inteligente

WeatherGuard monitora variáveis meteorológicas em tempo real (via OpenWeatherMap), identifica condições de risco (como vendavais, chuvas intensas ou calor extremo) em uma determinada frequência e gera alertas automáticos para os usuários cadastrados conforme sua cidade.

Com base nesses dados, o sistema identifica condições críticas e gera automaticamente alertas para cada usuário. Esses alertas são exibidos em um aplicativo mobile intuitivo.

Mais do que uma aplicação técnica, o WeatherGuard é uma iniciativa com impacto social, que busca informar, prevenir e salvar vidas por meio da tecnologia.

Projeto feito usando expo, navegação entre rotas utilizando expo-router.

## 🎬 Vídeo Demonstrativo

👉 [Clique aqui para assistir no YouTube](https://www.youtube.com/watch?v=xa_NdI7bojU)

---

# Configurando o projeto

Após clonar o repositório, rode o comando para instalar os pacotes:
```bash
npm install
```
# Rodando o projeto

antes de rodar o projeto, devemos configurar o IP da API Java com o IP do seu computador:

Abra o Prompt de Comando (cmd) e execute:
```bash
ipconfig
```
Copie o valor exibido em Endereço IP local (exemplo: http://192.165.10.10:8080) e cole aqui:

```bash
EXPO_PUBLIC_API_URL=http://<SEU_IP_LOCAL_AQUI>:8080/api
```
depois, basta seguir o passo a passo de como rodar a API Weatherguard pelo Link abaixo:

# Api Java:

## https://github.com/LuigiBerzaghi/WeatherGuardDB

# IoT:

## https://github.com/Guilherme-Pelissari/GS-IOT-IA-Weather-Guard

Para rodar o projeto num dispositivo Android:
```bash
npm run android
```
Para rodar o projeto num dispositivo iOS:
```bash
npm run ios
```
Para rodar o projeto num dispositivo Web:
```bash
npm run web
```
# Link Figma

## https://www.figma.com/design/nI2yZALezATo6PaIfQ5jvL/GS-MOBILE?node-id=0-1&t=GpaMAzo68yr2RPGj-1

