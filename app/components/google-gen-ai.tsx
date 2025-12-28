'use client';

import { GoogleGenAI } from '@google/genai';
import { useState } from 'react';

export function GenAI() {


    const [ai] = useState(() => new GoogleGenAI({
        'apiKey': 'AIzaSyBTBtQ-3fbKcfjAtNql2o2dTM7BOiBcMQI'
    }));
    const callGenAI = async () => {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Explain how AI works in a few words",
        });
        console.log(response.text);
    };

    return (
        <div>
            <button
            onClick={() => {callGenAI();}}
            className="px-4 py-2 bg-blue-500 text-white rounded disabled:bg-gray-300">
                Call Google GenAI
            </button>
        </div>
    );
}