import React, { useEffect, useState } from "react";
import RichTextEditor, { type EditorValue } from "react-rte";
import Loading from "../loading/loading";

const CustomEditor: React.FC<{ onChange: (e: string) => void }> = ({
  onChange,
}) => {
  const [value, setValue] = useState<EditorValue | null>(null);

  useEffect(() => {
    const importModule = async () => {
      //import module on the client-side to get `createEmptyValue` instead of a component
      const rte = await import("react-rte");
      setValue(rte.default.createEmptyValue());
    };

    importModule().finally(() => {
      console.log("just to hide error");
    });
  }, []);

  const handleOnChange = (value: EditorValue) => {
    setValue(value);
    if (onChange) {
      onChange(value.toString("html"));
    }
  };

  return value == null ? (
    <Loading />
  ) : (
    <RichTextEditor
      value={value}
      className="bg-slate-400"
      onChange={handleOnChange}
      toolbarConfig={{
        display: [
          "HISTORY_BUTTONS",
          "INLINE_STYLE_BUTTONS",
          "BLOCK_TYPE_BUTTONS",
          "LINK_BUTTONS",
          "BLOCK_TYPE_DROPDOWN",
          "IMAGE_BUTTON",
          //   "HISTORY_BUTTONS",
        ],
        INLINE_STYLE_BUTTONS: [
          { label: "Bold", style: "BOLD", className: "custom-css-class" },
          { label: "Italic", style: "ITALIC" },
          { label: "Underline", style: "UNDERLINE" },
        ],
        BLOCK_TYPE_DROPDOWN: [
          { label: "Normal", style: "unstyled" },
          { label: "Heading Large", style: "header-one" },
          { label: "Heading Medium", style: "header-two" },
          { label: "Heading Small", style: "header-three" },
        ],
        BLOCK_TYPE_BUTTONS: [
          { label: "UL", style: "unordered-list-item" },
          { label: "OL", style: "ordered-list-item" },
        ],
        BLOCK_ALIGNMENT_BUTTONS: [],
      }}
    />
  );
};

export default CustomEditor;
