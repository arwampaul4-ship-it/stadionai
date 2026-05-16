const express = require("express");
const cors = require("cors");
const Replicate = require("replicate");
const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

app.post("/api/change-background", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: "Gambar tidak ditemukan" });

    const output = await replicate.run(
      "adirik/stadium-background-v1",
      {
        input: { 
          image: image, 
          prompt: "football stadium, night match, bright floodlights, crowd, realistic" 
        }
      }
    );
    res.json({ result: output });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Gagal memproses gambar" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
