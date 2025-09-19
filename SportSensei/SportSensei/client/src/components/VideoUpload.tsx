import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Video, 
  CheckCircle, 
  AlertCircle,
  FileVideo,
  X
} from "lucide-react";

interface VideoUploadProps {
  onVideoUploaded: (video: any) => void;
  gameId?: string;
}

export function VideoUpload({ onVideoUploaded, gameId }: VideoUploadProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      setIsUploading(true);
      setUploadProgress(0);

      // Simulate upload progress // Todo: Remove mock functionality
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setUploadComplete(true);
            onVideoUploaded(file);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  }, [onVideoUploaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.mkv']
    },
    maxSize: 100 * 1024 * 1024, // 100MB
    multiple: false
  });

  const resetUpload = () => {
    setUploadedFile(null);
    setUploadProgress(0);
    setIsUploading(false);
    setUploadComplete(false);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Upload Your Training Video</h1>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto">
          Record yourself performing the selected technique. Our AI will analyze your form 
          and provide detailed coaching feedback.
        </p>
      </div>

      {!uploadedFile ? (
        <Card className="border-2 border-dashed transition-colors hover:border-primary/50">
          <CardContent className="p-12">
            <div
              {...getRootProps()}
              className={`text-center space-y-6 cursor-pointer transition-all duration-200 ${
                isDragActive ? 'scale-105' : ''
              }`}
              data-testid="dropzone-video-upload"
            >
              <input {...getInputProps()} />
              
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  {isDragActive ? 'Drop your video here' : 'Upload Training Video'}
                </h3>
                <p className="text-muted-foreground">
                  Drag and drop your video file, or click to browse
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-center space-x-4">
                  <Badge variant="outline">MP4</Badge>
                  <Badge variant="outline">MOV</Badge>
                  <Badge variant="outline">AVI</Badge>
                  <Badge variant="outline">MKV</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Maximum file size: 100MB
                </p>
              </div>
              
              <Button size="lg" className="font-semibold">
                <Video className="w-5 h-5 mr-2" />
                Choose Video File
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileVideo className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{uploadedFile.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(uploadedFile.size)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={resetUpload}
                data-testid="button-remove-video"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Uploading...</span>
                  <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            {uploadComplete && (
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Upload Complete!</span>
              </div>
            )}

            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-orange-500" />
                <span className="text-sm font-medium">Recording Tips</span>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Ensure good lighting and clear view of your technique</li>
                <li>• Record from the side or angle that best shows your form</li>
                <li>• Include 2-3 repetitions of the movement for better analysis</li>
                <li>• Keep the camera steady and maintain consistent framing</li>
              </ul>
            </div>

            {uploadComplete && (
              <Button 
                size="lg" 
                className="w-full font-semibold h-12"
                onClick={() => onVideoUploaded(uploadedFile)}
                data-testid="button-analyze-video"
              >
                Analyze My Technique
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}