import React, { FC, useEffect } from 'react';
import { Controller, UseFormSetValue } from 'react-hook-form';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import Editor from '@ckeditor/ckeditor5-build-classic';
import dynamic from 'next/dynamic';

type CKEditorComponentProps = {
  control: any;
  name: string;
  setValue: UseFormSetValue<any>;
  defaultValue?: string;
};

const CKEditorController: FC<CKEditorComponentProps> = ({
  control,
  name,
  setValue,
  defaultValue,
}) => {

 

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field }) => (
        <div>
          {typeof window !== 'undefined' && (
            <CKEditor
              editor={Editor}
              data={field.value || defaultValue || ''}
              onChange={(event: any, editor: any) => {
                const data = editor.getData();
                setValue(name, data);
              }}
              // config={{
              //   // Your CKEditor configuration options
              // }}
            />
          )}
        </div>
      )}
    />
  );
};

export default CKEditorController;
