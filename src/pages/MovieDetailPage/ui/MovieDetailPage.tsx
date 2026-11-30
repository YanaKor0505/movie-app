import { ContentDetails } from "@/widgets";
import { useParams } from "react-router-dom";

function MovieDetailPage() {
  const { movieId } = useParams();

  return <ContentDetails contentId={Number(movieId)} contentType="movie" />;
}

export default MovieDetailPage;
