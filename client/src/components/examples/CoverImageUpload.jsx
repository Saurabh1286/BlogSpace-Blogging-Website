import { useState } from 'react';
import CoverImageUpload from './CoverImageUpload';

export default function CoverImageUploadExample() {
  const [imageUrl, setImageUrl] = useState('');

  return (
    <div className="max-w-2xl p-8">
      <CoverImageUpload
        value={imageUrl}
        onChange={setImageUrl}
      />
    </div>
  );
}
