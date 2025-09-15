import Banner from './Banner';
import '../styles/App.css';
import ShoppingList from './ShoppingList';

function App(){
    return (
        <div className="App">
            <Banner />
            
            <ShoppingList />
        </div>

    );
}

export default App;