import React from 'react';
import './App.css';

function App() {
    const [inputNameValue, setInputNameValue] = React.useState('');
    const [inputAgeValue, setInputAgeValue] = React.useState('');
    const [inputComment,setInputComment] = React.useState('');
    const [newsletterValue, toggleNewsletterValue] = React.useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        console.log({
            name: inputNameValue,
            age: inputAgeValue,
            comment: inputComment,
            newsletter: newsletterValue,
        }, ": is verstuurd")
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <h2>Gegevens</h2>
                    <p>
                        <label htmlFor="form-name">Naam: </label>
                        <input
                            type="text"
                            id="form-name"
                            name="inputName"
                            value={inputNameValue}
                            onChange={ event => setInputNameValue(event.target.value) }
                        />

                    </p>
                    <p>
                        <label htmlFor="form-age">Leeftijd: </label>
                        <input
                            type="number"
                            id="form-age"
                            name="inputAge"
                            value={inputAgeValue}
                            onChange={ event => setInputAgeValue(event.target.value)}

                        />
                    </p>
                </div>
                <div>
                    <h2>Jouw review</h2>
                    <p>
                        <label htmlFor="form-comment">Opmerking: </label>
                        <textarea
                            id="form-comment"
                            placeholder="Wat vond je van het recept?"
                            name="inputComment"
                            value={inputComment}
                            onChange={ event => setInputComment(event.target.value)}
                            ></textarea>
                    </p>
                    <p>
                        <label htmlFor="form-newsletter">
                            <input
                                type="checkbox"
                                id="form-newsletter"
                                name="subscribeNewsletter"
                                checked={newsletterValue}
                                onChange= { () => toggleNewsletterValue(!newsletterValue)}
                            />
                            Ik schrijf me in voor de nieuwsbrief
                        </label>
                    </p>
                    <p>
                        <button
                            type="submit"
                        >Versturen</button>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default App;
