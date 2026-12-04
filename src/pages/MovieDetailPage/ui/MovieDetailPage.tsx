import { useParams } from "react-router-dom";
import { CONTENT_VARIANT } from "@/shared";
import { ContentDetails } from "@/widgets";

function MovieDetailPage() {
  const { movieId } = useParams();

  return (
    <ContentDetails
      contentId={Number(movieId)}
      contentType={CONTENT_VARIANT.MOVIE}
    />
  );
}

export default MovieDetailPage;
