import React, { useRef } from 'react';

interface LogoUploadProps {
  onUpload: (logoUrl: string) => void;
  onRemove: () => void;
  currentLogo: string | null;
}

const LogoUpload: React.FC<LogoUploadProps> = ({ onUpload, onRemove, currentLogo }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Basic size check (e.g., 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('File is too large. Please select a file smaller than 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload(reader.result as string);
      };
      reader.onerror = () => {
        alert('There was an error reading the file.');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="logo-upload" className="py-10 bg-brand-gray-light border-y border-brand-gray">
      <div className="container mx-auto px-6 max-w-[1200px] text-center">
        <h2 className="text-xl font-bold mb-2">Customize Company Logo</h2>
        <p className="text-brand-navy-light mb-6 max-w-2xl mx-auto">Upload your company's logo to have it appear in the header and footer. For best results, use a transparent PNG.</p>
        <div className="flex justify-center items-center gap-4 flex-wrap">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/svg+xml, image/webp"
            className="hidden"
            aria-label="Logo file upload"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-brand-navy text-white font-bold py-2 px-6 rounded-lg hover:bg-brand-navy-light transition-colors"
          >
            Upload Logo
          </button>
          {currentLogo && (
            <button
              onClick={onRemove}
              className="bg-transparent border-2 border-brand-gray-dark text-brand-gray-dark font-bold py-2 px-6 rounded-lg hover:bg-brand-gray-dark hover:text-white transition-colors"
            >
              Remove Custom Logo
            </button>
          )}
        </div>
        {currentLogo && (
            <div className="mt-6">
                <p className="text-sm font-semibold text-brand-navy mb-2">Current Logo:</p>
                <div className="inline-block bg-white p-2 rounded-md shadow-md">
                    <img src={currentLogo} alt="Current company logo" className="h-12 w-auto" />
                </div>
            </div>
        )}
      </div>
    </section>
  );
};

export default LogoUpload;
