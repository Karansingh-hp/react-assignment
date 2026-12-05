
import React, { useContext } from 'react';
import LanguageContext from '../context/LanguageContext';

const Language = () => {

    const { language, setLanguage } = useContext(LanguageContext);

    return (
        <div>
            <h2>Q3. Language Switcher</h2>

            <button onClick={() => setLanguage('English')}>
                English
            </button>

            <button onClick={() => setLanguage('Hindi')}>
                Hindi
            </button>

            <h3>
                {language === 'English'
                    ? 'Welcome to React JS'
                    : 'रिएक्ट जेएस   में आपका स्वागत है'}
            </h3>

        </div>
    );
};

export default Language;
