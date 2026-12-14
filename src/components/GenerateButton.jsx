import { WandSparkles } from 'lucide-react';
import './GenerateButton.css';

function GenerateButton({ fetchActivity }) {
    return (
        <button type="button" className="generate-button" onClick={fetchActivity}>
            <WandSparkles size={20} />
            Generate activity
        </button>
    );
}

export default GenerateButton;
