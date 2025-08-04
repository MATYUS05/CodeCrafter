export default async function handler(request, response) {
  const apiKey = process.env.NEWS_API_KEY; 
  const apiUrl = `https://newsapi.org/v2/everything?q=technology&apiKey=${apiKey}`;

  try {
    const newsResponse = await fetch(apiUrl);
    const newsData = await newsResponse.json();
    if (!newsResponse.ok) {
      return response.status(newsResponse.status).json({ message: newsData.message });
    }
    return response.status(200).json(newsData);

  } catch (error) {
    return response.status(500).json({ message: 'Internal Server Error' });
  }
}