export const getDummyData = (req, res) => {
    const hardcodedData = [
        { id: 101, title: "Product A", price: 15000 },
        { id: 102, title: "Product B", price: 25000 }
    ];
    res.success({ source: "Dummy Module", data: hardcodedData }, "Berhasil mengambil data dummy hardcode");
};
