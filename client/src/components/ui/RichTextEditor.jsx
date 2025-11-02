import { useRef, useEffect, useState, useContext } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import Link from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import { Node, mergeAttributes } from "@tiptap/core";
import { findParentNode } from "@tiptap/core";
import { useToast } from '@/hooks/use-toast.js'
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Bold,
  Italic,
  Underline as UnderlineIconLucide,
  Superscript as SuperscriptIconLucide,
  Subscript as SubscriptIconLucide,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIconLucide,
  ImagePlus,
  Type,
  Palette,
} from "lucide-react";
import axios from "axios";
import { authorContext } from "../../pages/authorContext";
// Custom FontSize Extension
const FontSize = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: (element) =>
          element.style.fontSize?.replace(/['"]+/g, "") || null,
        renderHTML: (attributes) => {
          if (!attributes.fontSize) return {};
          return { style: `font-size: ${attributes.fontSize}` };
        },
      },
    };
  },
});

// Custom ImageWithCaption Node
export const ImageWithCaption = Node.create({
  name: "imageWithCaption",
  group: "block",
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      src: { default: null },
      alt: { default: null },
      caption: { default: "" },
      width: { default: "80%" },
    };
  },

  parseHTML() {
    return [{ tag: "figure[data-type='imageWithCaption']" }];
  },

  renderHTML({ node }) {
    return [
      "figure",
      mergeAttributes({
        "data-type": "imageWithCaption",
        style: "text-align:center;position:relative;margin:2rem auto;",
      }),
      [
        "img",
        mergeAttributes({
          src: node.attrs.src,
          alt: node.attrs.alt,
          style: `width:${node.attrs.width};height:auto;cursor:pointer;display:block;margin:0 auto;border-radius:0.5rem;`,
          class: "editor-image",
        }),
      ],
      [
        "figcaption",
        {
          contenteditable: true,
          style:
            "margin-top:0.5rem;font-size:0.875rem;color:hsl(var(--muted-foreground));text-align:center;outline:none;",
        },
        node.attrs.caption || "Click to add caption",
      ],
    ];
  },

  addCommands() {
    return {
      insertImageWithCaption:
        (options) =>
        ({ commands }) =>
          commands.insertContent({ type: this.name, attrs: options }),
    };
  },
});

export default function RichTextEditor({
  content,
  onChange,
  placeholder = "Start writing your story...",
}) {
  const {toast} = useToast();
  const imgUrl = 'http://localhost:5000/api/images/fetch-image'
  const {API} = useContext(authorContext);
  const imageInputRef = useRef(null);
  const [fontSize, setFontSize] = useState("16px");
  const [textColor, setTextColor] = useState("#000000");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
        bulletList: {
          keepMarks: true,
          keepAttributes: false,
        },
        orderedList: {
          keepMarks: true,
          keepAttributes: false,
        },
        blockquote: true,
        codeBlock: true,
      }),
      TextStyle,
      FontSize,
      Color,
      Underline,
      Superscript,
      Subscript,
      Placeholder.configure({ placeholder }),
      Link.configure({
        openOnClick: true,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
          class: "editor-link",
        },
      }),
      ImageWithCaption,
    ],
    content,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class:
          "editor-content max-w-none focus:outline-none min-h-[400px] px-8 py-6",
      },
    },
  });

  // Image resize functionality
  useEffect(() => {
    if (!editor) return;

    const handleImageClick = (e) => {
      const img = e.target.closest("img.editor-image");
      if (!img) return;

      document.querySelectorAll(".image-resizer").forEach((el) => el.remove());
      const figure = img.closest("figure");
      if (!figure) return;

      const resizer = document.createElement("div");
      resizer.className = "image-resizer";
      resizer.style.cssText = `
        position:absolute;bottom:5px;right:5px;width:20px;height:20px;
        background:hsl(var(--primary));border-radius:50%;cursor:nwse-resize;
        z-index:1000;border:2px solid white;
      `;
      figure.style.position = "relative";
      figure.appendChild(resizer);

      let isResizing = false;
      let startX = 0;
      let startWidth = 0;

      const onMouseDown = (e) => {
        e.preventDefault();
        e.stopPropagation();
        isResizing = true;
        startX = e.clientX;
        startWidth = img.offsetWidth;
      };

      const onMouseMove = (e) => {
        if (!isResizing) return;
        const diff = e.clientX - startX;
        const newWidth = Math.max(100, Math.min(startWidth + diff, 800));
        img.style.width = newWidth + "px";
      };

      const onMouseUp = () => {
        if (!isResizing) return;
        isResizing = false;
        resizer.remove();
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);

        const parent = findParentNode(
          (node) => node.type.name === "imageWithCaption"
        )(editor.state.selection);
        if (parent) {
          editor
            .chain()
            .focus()
            .setNode("imageWithCaption", {
              ...parent.node.attrs,
              width: img.style.width,
            })
            .run();
        }
      };

      resizer.addEventListener("mousedown", onMouseDown);
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    };

    editor.view.dom.addEventListener("click", handleImageClick);
    return () => editor.view.dom.removeEventListener("click", handleImageClick);
  }, [editor]);

  if (!editor) return null;

  const toggleLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    
    // If there's already a link, ask if they want to remove it
    if (previousUrl) {
      const remove = window.confirm("Remove link?");
      if (remove) {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
        return;
      }
    }
    
    // Get selection text
    const { from, to } = editor.state.selection;
    const text = editor.state.doc.textBetween(from, to, "");
    
    // If no text is selected, prompt for both text and URL
    if (!text) {
      const linkText = window.prompt("Enter link text:");
      if (!linkText) return;
      
      const url = window.prompt("Enter URL (e.g., https://example.com):");
      if (!url) return;
      
      editor
        .chain()
        .focus()
        .insertContent(`<a href="${url}">${linkText}</a>`)
        .run();
    } else {
      // If text is selected, just ask for URL
      const url = window.prompt("Enter URL (e.g., https://example.com):", previousUrl || "");
      if (url === null) return;
      
      if (url === "") {
        editor.chain().focus().extendMarkRange("link").unsetLink().run();
      } else {
        editor
          .chain()
          .focus()
          .extendMarkRange("link")
          .setLink({ href: url })
          .run();
      }
    }
  };

  const applyFontSize = (size) => {
    setFontSize(size);
    editor.chain().focus().setMark("textStyle", { fontSize: size }).run();
  };

  const applyColor = (color) => {
    setTextColor(color);
    editor.chain().focus().setColor(color).run();
  };
  const uploadImage = async (file) => {
  if (!file) return null;

  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await axios.post(`${API}/images/store-image`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const { imgHash, filePath } = response.data;
    console.log("Stored image hash:", imgHash);

    toast({
      title: "Image uploaded",
      description: `Image uploaded successfully`,
    });

    return filePath; // URL/path returned from server
  } catch (err) {
    console.error("Error uploading image:", err);

    const description =
      err.response?.data?.message || err.message || "Unknown error";

    toast({
      title: "Error saving image!",
      description,
      variant: "destructive",
    });

    return null;
  }
};

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset input so same file can be uploaded again
    e.target.value = "";

    try {
      // 1️⃣ Upload the image to server and get URL
      const uploadedImageUrl = await uploadImage(file);

      if (!uploadedImageUrl) return; // stop if upload failed

      // 2️⃣ Ask user for optional caption
      const caption = window.prompt("Enter image caption (optional):") || "";
      const serverURL = `${imgUrl}/${uploadedImageUrl}`;
      // 3️⃣ Insert image into editor
      editor.commands.insertImageWithCaption({
        src: serverURL,
        caption,
        alt: caption,
        width: "80%",
      });

      console.log(
        "Image added to editor:",
        file.name,
        caption ? `Caption: ${caption}` : "",
        "at: ", serverURL
      );
    } catch (err) {
      console.error("Error handling image upload:", err);
      toast({
        title: "Unexpected error!",
        description: err.message,
        variant: "destructive",
      });
    }
  };


  const colorPresets = [
    { name: "Black", value: "#000000" },
    { name: "Red", value: "#ef4444" },
    { name: "Orange", value: "#f97316" },
    { name: "Yellow", value: "#eab308" },
    { name: "Green", value: "#22c55e" },
    { name: "Blue", value: "#3b82f6" },
    { name: "Purple", value: "#a855f7" },
    { name: "Pink", value: "#ec4899" },
  ];

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="bg-card border-b p-2 flex flex-wrap gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive("bold") ? "bg-muted" : ""}
          data-testid="button-bold"
        >
          <Bold className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive("italic") ? "bg-muted" : ""}
          data-testid="button-italic"
        >
          <Italic className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={editor.isActive("underline") ? "bg-muted" : ""}
          data-testid="button-underline"
        >
          <UnderlineIconLucide className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          className={editor.isActive("superscript") ? "bg-muted" : ""}
          data-testid="button-superscript"
        >
          <SuperscriptIconLucide className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          className={editor.isActive("subscript") ? "bg-muted" : ""}
          data-testid="button-subscript"
        >
          <SubscriptIconLucide className="h-4 w-4" />
        </Button>

        <Select value={fontSize} onValueChange={applyFontSize}>
          <SelectTrigger className="w-24 h-8 backdrop-blur-md bg-background/80" data-testid="select-font-size">
            <Type className="h-4 w-4 mr-1" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="backdrop-blur-md bg-background/95">
            <SelectItem value="12px">12px</SelectItem>
            <SelectItem value="14px">14px</SelectItem>
            <SelectItem value="16px">16px</SelectItem>
            <SelectItem value="18px">18px</SelectItem>
            <SelectItem value="20px">20px</SelectItem>
            <SelectItem value="24px">24px</SelectItem>
            <SelectItem value="32px">32px</SelectItem>
            <SelectItem value="48px">48px</SelectItem>
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="backdrop-blur-md bg-background/80"
              data-testid="button-color"
            >
              <Palette className="h-4 w-4 mr-1" />
              <div
                className="w-4 h-4 rounded border"
                style={{ backgroundColor: textColor }}
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 backdrop-blur-md bg-background/95">
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {colorPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    className="w-full aspect-square rounded border-2 hover:scale-110 transition-transform"
                    style={{ backgroundColor: preset.value }}
                    onClick={() => applyColor(preset.value)}
                    title={preset.name}
                  />
                ))}
              </div>
              <div className="flex gap-2 items-center">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => applyColor(e.target.value)}
                  className="w-12 h-8 rounded cursor-pointer"
                />
                <span className="text-sm text-muted-foreground">Custom</span>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          className={editor.isActive("heading", { level: 1 }) ? "bg-muted" : ""}
          data-testid="button-heading1"
        >
          <Heading1 className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={editor.isActive("heading", { level: 2 }) ? "bg-muted" : ""}
          data-testid="button-heading2"
        >
          <Heading2 className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={editor.isActive("heading", { level: 3 }) ? "bg-muted" : ""}
          data-testid="button-heading3"
        >
          <Heading3 className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editor.isActive("bulletList") ? "bg-muted" : ""}
          data-testid="button-bullet-list"
        >
          <List className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editor.isActive("orderedList") ? "bg-muted" : ""}
          data-testid="button-ordered-list"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={editor.isActive("blockquote") ? "bg-muted" : ""}
          data-testid="button-quote"
        >
          <Quote className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={toggleLink}
          data-testid="button-link"
        >
          <LinkIconLucide className="h-4 w-4" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => imageInputRef.current?.click()}
          data-testid="button-image"
        >
          <ImagePlus className="h-4 w-4" />
        </Button>
      </div>

      <style>{`
        /* ProseMirror base styles - CRITICAL */
        .ProseMirror {
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        
        /* Heading styles */
        .ProseMirror h1 {
          font-size: 2em;
          font-weight: bold;
          margin: 0.67em 0;
          line-height: 1.2;
        }
        
        .ProseMirror h2 {
          font-size: 1.5em;
          font-weight: bold;
          margin: 0.75em 0;
          line-height: 1.3;
        }
        
        .ProseMirror h3 {
          font-size: 1.17em;
          font-weight: bold;
          margin: 0.83em 0;
          line-height: 1.4;
        }
        
        /* List styles */
        .ProseMirror ul,
        .ProseMirror ol {
          padding-left: 2em;
          margin: 1em 0;
        }
        
        .ProseMirror ul {
          list-style-type: disc;
        }
        
        .ProseMirror ol {
          list-style-type: decimal;
        }
        
        .ProseMirror li {
          margin: 0.25em 0;
        }
        
        .ProseMirror li p {
          margin: 0;
        }
        
        /* Blockquote styles */
        .ProseMirror blockquote {
          border-left: 4px solid #ddd;
          padding-left: 1em;
          margin: 1em 0;
          font-style: italic;
          color: #666;
        }
        
        /* Link styles */
        .ProseMirror a {
          color: #3b82f6;
          text-decoration: underline;
          cursor: pointer;
        }
        
        .ProseMirror a:hover {
          color: #2563eb;
          text-decoration: underline;
        }
        
        .ProseMirror a.editor-link {
          color: #3b82f6;
          text-decoration: underline;
        }
        
        .ProseMirror a.editor-link:hover {
          color: #2563eb;
          background-color: #dbeafe;
          border-radius: 2px;
        }
        
        /* Paragraph styles */
        .ProseMirror p {
          margin: 0.5em 0;
        }
        
        .ProseMirror p:first-child {
          margin-top: 0;
        }
        
        .ProseMirror p:last-child {
          margin-bottom: 0;
        }
        
        /* Image styles */
        .ProseMirror .editor-image {
          cursor: pointer;
          transition: transform 0.2s;
        }
        
        .ProseMirror .editor-image:hover {
          outline: 2px solid hsl(var(--primary));
          outline-offset: 2px;
        }
        
        .ProseMirror figure {
          margin: 2rem auto !important;
          text-align: center !important;
          position: relative;
        }
        
        .ProseMirror figcaption {
          margin-top: 0.5rem !important;
          font-size: 0.875rem !important;
          color: hsl(var(--muted-foreground)) !important;
          outline: none !important;
          text-align: center !important;
          display: block !important;
        }
        
        .ProseMirror figcaption:focus {
          background: hsl(var(--muted));
          padding: 0.25rem;
          border-radius: 0.25rem;
        }
        
        .ProseMirror figcaption:empty:before {
          content: 'Click to add caption';
          color: hsl(var(--muted-foreground));
          opacity: 0.5;
        }
        
        /* Placeholder */
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #adb5bd;
          pointer-events: none;
          height: 0;
        }
      `}</style>

      <EditorContent editor={editor} data-testid="editor-content" />

      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
        data-testid="input-file-editor-image"
      />
    </div>
  );
}