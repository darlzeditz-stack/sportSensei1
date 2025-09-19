import { VideoUpload } from '../VideoUpload';

export default function VideoUploadExample() {
  return (
    <div className="p-6">
      <VideoUpload
        onVideoUploaded={(video) => console.log('Video uploaded:', video)}
        gameId="basketball-shooting"
      />
    </div>
  );
}