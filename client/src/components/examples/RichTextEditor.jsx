import { useState } from 'react';
import RichTextEditor from './RichTextEditor';

export default function RichTextEditorExample() {
  const [content, setContent] = useState('<p>Start writing...</p>');

  return (
    <div className="max-w-4xl p-8">
      <RichTextEditor
        content={content}
        onChange={setContent}
        placeholder="Tell your story..."
      />
    </div>
  );
}
