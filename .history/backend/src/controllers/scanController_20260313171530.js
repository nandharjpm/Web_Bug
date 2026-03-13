const axios = requier("axios");

exports.scanDomain = async (req, res) => {
    try{
        const {domain} = req.body;
        if(!domain){
            return res.status(400).json({error:"Domain Required"});
        }

        const apiKey = ""
    }
}