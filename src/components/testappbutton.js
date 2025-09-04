import { evaluationAPI } from '../api/evaluationAPI';

// Add this inside your component
const handleTestButton = async () => {
  alert('Testing backend...');
  
  try {
    const result = await evaluationAPI.getTeams();
    
    if (result.success) {
      alert(`✅ Connected! Found ${result.data.length} teams`);
    } else {
      alert('❌ Backend error');
    }
  } catch (error) {
    alert('❌ Cannot connect to backend');
  }
};

// Add this button to your JSX
<TouchableOpacity onPress={handleTestButton}>
  <Text>Test Backend Connection</Text>
</TouchableOpacity>