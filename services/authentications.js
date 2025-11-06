require("dotenv").config();
const axios = require("axios");

async function authenticateMeliToken() {
    const refreshToken = process.env.REFRESH_TOKEN;
    const clientId = process.env.MELI_CLIENT_ID;
    const clientSecret = process.env.MELI_CLIENT_SECRET;

    const url = `https://api.mercadolibre.com/oauth/token?grant_type=refresh_token&client_id=${clientId}&client_secret=${clientSecret}&refresh_token=${refreshToken}&site_id=MLB`;

    const headers = {
        "Content-Type": "application/x-www-form-urlencoded",
        site_id: "MLB",
    };

    try {
        const tokenResponse = await axios.post(url, { headers });
        const data = tokenResponse.data;

        const accessToken = data.access_token;

        if (!accessToken) {
            console.error("Erro: Não foi possível obter o access_token.");
            return [null, null];
        }

        return accessToken;
    } catch (error) {
        if (error.response) {
            console.error(
                `Erro na requisição: ${error.response.status} - ${error.response.data.error}`
            );
        } else {
            console.error(`Erro inesperado: ${error.message}`);
        }
        return [null, null];
    }
}

async function authenticateConnectToken() {
    const CLIENT_ID = process.env.CONNECT_CLIENT_ID;
    const CLIENT_SECRET = process.env.CONNECT_CLIENT_SECRET;
    const SCOPE = process.env.CONNECT_SCOPE;

    const url = process.env.CONNECT_AUTH_URL;

    const body = {
        clientId: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        scope: SCOPE,
    };

    const headers = {
        "Content-Type": "application/json",
    };

    try {
        const tokenResponse = await axios.post(url, body, { headers });
        const data = tokenResponse.data;
        const accessToken = data.access_token;
        return accessToken;
    } catch (error) {
        return error.data;
    }
}

module.exports = { authenticateMeliToken, authenticateConnectToken };
