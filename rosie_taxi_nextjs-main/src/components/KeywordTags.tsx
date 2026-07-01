import React from 'react';

interface RideTagsProps {
    text: string;
    title?: string
}

const HashTags: React.FC<RideTagsProps> = ({ text,title }) => {
    return (
        <div className="bg-black text-white max-w-4xl mx-auto my-10 rounded-xl shadow-green-theme shadow-md p-8 text-center">
                 {title ? (
                     <h2 className="text-3xl font-extrabold mb-6 drop-shadow-lg">
                         {title}
                     </h2>
                 ) : (
                     <h2 className="text-3xl font-extrabold mb-6 drop-shadow-lg">
                        LAX
                     </h2>
                )}
            <span
                className="tracking-normal leading-relaxed"
                style={{ fontSize: '22px' }}
            >
                {text}
            </span>
        </div>
    );
};

export default HashTags;