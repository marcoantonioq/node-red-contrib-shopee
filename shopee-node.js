const axios = require('axios');
const crypto = require('crypto');

module.exports = function(RED) {
    function ShopeeNode(config) {
        RED.nodes.createNode(this, config);
        const node = this;

        // Credenciais vindas da interface do nó
        this.shopeeId = config.shopeeId;
        this.shopeeSecret = config.shopeeSecret;

        node.on('input', async function(msg) {
            node.status({fill:"blue", shape:"dot", text:"gerando..."});

            // Pega a URL de msg.payload ou msg.payload.url
            const originUrl = (typeof msg.payload === 'string') ? msg.payload : msg.payload.url;

            if (!originUrl) {
                node.status({fill:"red", shape:"ring", text:"erro: sem url"});
                node.error("URL de origem não encontrada no msg.payload", msg);
                return;
            }

            const host = "https://open-api.affiliate.shopee.com.br/graphql";
            const body = JSON.stringify({ 
                query: `mutation { generateShortLink(input: { originUrl: "${originUrl}" }) { shortLink } }` 
            });

            const timestamp = Math.floor(Date.now() / 1000);
            const signatureBase = node.shopeeId + timestamp + body + node.shopeeSecret;
            const signature = crypto.createHash('sha256').update(signatureBase).digest('hex');

            try {
                const res = await axios.post(host, body, {
                    headers: {
                        "Authorization": `SHA256 Credential=${node.shopeeId}, Timestamp=${timestamp}, Signature=${signature}`,
                        "Content-Type": "application/json"
                    },
                    timeout: 15000
                });

                if (res.data && res.data.data && res.data.data.generateShortLink) {
                    msg.payload = res.data.data.generateShortLink.shortLink;
                    node.status({fill:"green", shape:"dot", text:"sucesso"});
                    node.send(msg);
                } else {
                    const errorMsg = res.data.errors ? res.data.errors[0].message : "Resposta inesperada";
                    throw new Error(errorMsg);
                }
            } catch (err) {
                node.status({fill:"red", shape:"ring", text:"erro API"});
                node.error("Shopee API Error: " + err.message, msg);
            }
        });
    }
    RED.nodes.registerType("shopee-gen", ShopeeNode);
}