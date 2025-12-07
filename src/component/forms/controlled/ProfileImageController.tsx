import AllIcons from "@/component/allIcons/AllIcons";
import { Button, Grid } from "@mui/material";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
// import uploadIcon from "../assets/images/file-upload-icon.svg";
// import profileIcon from "../assets/images/profile-thumb.svg";
// import document from "../assets/images/pin.png";
import { Controller, UseFormSetValue } from "react-hook-form";
import { toast } from "react-toastify";
import defaultPic from '../../../assets/login/dummyProfile.png'

type ImageUploadComponentProps = {
    control: any;
    name: string;
    setValue: UseFormSetValue<any>;
    defaultFile?: string;
};

const ProfileImageController: React.FC<ImageUploadComponentProps> = ({
    control,
    name,
    setValue,
    defaultFile
}) => {
    const [selectedDocument, setSelectedDocument] = useState<any>();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadButtonClick = () => {
        fileInputRef.current && fileInputRef.current.click();
    };

    const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files && event.target.files[0];
        if (file && file.size > 10 * 1024 * 1024) {
            toast.error("File size exceeds, file must be less than 10 MB.");
            return;
        } else {
            setSelectedDocument(file || null);
        }
    };

    // useEffect(() => {
    //     if (defaultFile) {
    //         setSelectedDocument(defaultFile);
    //     }
    // }, [defaultFile]);

    const handleRemoveFile = () => {
        setSelectedDocument(null);
        setValue(name, []);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="d-flex gap-20 flex-wrap formFieldSpacing">
            <Grid container justifyContent="flex-start" alignItems="center" spacing={3}>
                <Grid item md={12}>
                    <Controller
                        name={name}
                        control={control}
                        render={({ field: { onChange, onBlur } }) => (
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                onChange={(event) => {
                                    onChange(event.target.files && event.target.files[0]);
                                    handleFileInputChange(event);
                                }}
                                onBlur={onBlur}
                                accept={"image/png,image/jpg,image/jpeg"}
                            />
                        )}
                    />

                    {
                        <div style={{ position: 'relative', width: '120px', height: '120px' }}>
                            <div onClick={handleUploadButtonClick}>
                                <Image src={selectedDocument ? URL.createObjectURL(selectedDocument) : defaultFile?.length ? defaultFile : defaultPic} alt="Upload Icon" width={120} height={120} style={{ borderRadius: '50%', cursor: 'pointer' }} />
                                <div
                                    style={{
                                        position: 'absolute',
                                        bottom: '1px',
                                        right: '12px',
                                        borderRadius: '60%',
                                        backgroundColor: '#000',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        width: '30px',
                                        height: '30px',
                                        cursor:'pointer'
                                    }}
                                >
                                    
                                    <AllIcons iconName={'pencil'} width={'20px'} height={'20px'} strokeColor={'#fff'} />
                                </div>
                            </div>
                        </div>
                    }
                </Grid>
            </Grid>
        </div>
    );
};

export default ProfileImageController;
