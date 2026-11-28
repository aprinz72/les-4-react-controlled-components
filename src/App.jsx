import React from 'react';
import './App.css';

function App() {
    const [inputNameValue, setInputNameValue] = React.useState('');
    const [inputAgeValue, setInputAgeValue] = React.useState('');
    const [inputComment,setInputComment] = React.useState('');
    const [newsletterValue, toggleNewsletterValue] = React.useState(false);
    const [submitMessage, setSubmitMessage] = React.useState("Verstuurd");

    function handleSubmit(event) {
        event.preventDefault();
        console.log({
            name: inputNameValue,
            age: inputAgeValue,
            comment: inputComment,
            newsletter: newsletterValue,
        }, ": is verstuurd")
        setSubmitMessage("Hoera, gelukt!");
    }

    return (
        <main>
            <header>
                <h1>Chicken fajita wrap</h1>
            </header>
            <form onSubmit={handleSubmit}>
                <div className="gegevens">
                    <h2>Gegevens</h2>
                    <p>
                        <label htmlFor="form-name">Naam: </label>
                        <input
                            className= "naam"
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
                            className="age"
                            type="number"
                            id="form-age"
                            name="inputAge"
                            value={inputAgeValue}
                            onChange={ event => setInputAgeValue(event.target.value)}

                        />
                    </p>
                </div>
                <div className="review">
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
                        >{submitMessage}</button>
                    </p>
                </div>
            </form>
        </main>
    );
}

export default App;
