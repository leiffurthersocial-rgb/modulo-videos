import { VideoLibrary } from "@/components/video-library";
import { getAllTags, getAllTools, getAllVideos } from "@/lib/videos";

export default function HomePage() {
  return (
    <>
      <h1 className="max-w-3xl pb-12 pt-8 text-3xl font-medium tracking-tight sm:pb-16 sm:pt-16 sm:text-4xl">
        Modulo Videos <span className="text-muted">— a library of AI-generated videos</span>
      </h1>
      <VideoLibrary videos={getAllVideos()} tags={getAllTags()} tools={getAllTools()} />
    </>
  );
}
