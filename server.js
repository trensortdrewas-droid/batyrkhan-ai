const express = require("express");
const app = express();
app.use(express.json({limit:"20mb"}));

app.post("/api/chat", async (req,res) => {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":"Bearer "+process.env.OPENAI_API_KEY
      },
      body:JSON.stringify({
        model:"gpt-4o-mini",
        messages:req.body.messages.map(m=>({
          role:m.role,
          content:m.content
        }))
      })
    });
    const data = await response.json();
    res.json({reply:data.choices[0].message.content});
  } catch(e) {
    res.status(500).json({error:e.message});
  }
});

app.get("/",(req,res)=>res.send("Batyrkhan AI server is running"));
app.listen(process.env.PORT || 3000);
