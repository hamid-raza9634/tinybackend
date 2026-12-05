import url from "../models/url.js";

export const redirectURL = async (req, res) => {
    const { shortId } = req.params;
    try {
        const resurls = await url.find({ shorturl: shortId });
        const element = resurls[0];
        res.redirect(element.longurl);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            err: error,
        });
    }
};