import axios from "axios";

const scanDomain = async (req, res) => {
    try {
        const { domain } = req.body;

        if (!domain) {
            return res.status(400).json({ error: "Domain Required" });
        }

        const apiKey = "YOUR_API_KEY";
        const url = `https://api.viewdns.info/portscan/?host=${domain}&apikey=${apiKey}&output=json`;

        const response = await axios.get(url);
        const result = response.data;

        res.json({
            domain: domain,
            scan: result
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: "Scan failed"
        });
    }
};

export default scanDomain;