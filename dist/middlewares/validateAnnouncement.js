export const validateAnnouncement = (req, res, next) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.error("Title dan Content tidak boleh kosong", 400);
    }
    next();
};
