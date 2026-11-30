import { ContentDetails } from "@/widgets";
import { useParams } from "react-router-dom";

function TVDetailPage() {
  const { tvId } = useParams();

  return <ContentDetails contentId={Number(tvId)} contentType="tv" />;
}

export default TVDetailPage;
