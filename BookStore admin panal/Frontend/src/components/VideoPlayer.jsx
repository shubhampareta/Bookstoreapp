function VideoPlayer({ url }) {
  if (!url) {
    return <p className="text-gray-400">No video URL</p>;
  }

  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/
  );

  if (match) {
    return (
      <iframe
        width="100%"
        height="450"
        src={`https://www.youtube.com/embed/${match[1]}`}
        allowFullScreen
        className="rounded-lg"
      />
    );
  }

  return <video controls src={url} className="w-full rounded-lg" />;
}

export default VideoPlayer;
