export async function GET() {
  const jsonResponse = [
    {
      date: "24-08-2023",
      refId: "#834343434342",
      to: "Bloom Enterprise Sdn Bhd",
      trans_type: "Duitnow payment",
      amount: 1200,
    },
    {
      date: "14-07-2023",
      refId: "#834343434342",
      to: "Muhammad Andy Asmawi",
      trans_type: "Duitnow payment",
      amount: 54810.16,
    },
    {
      date: "12-07-2023",
      refId: "#834343434342",
      to: "Utilities Company Sdn Bhd",
      trans_type: "Duitnow payment",
      amount: 100,
    },
  ];
  return new Response(JSON.stringify({ data: jsonResponse }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
