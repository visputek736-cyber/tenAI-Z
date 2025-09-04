// Add this import at the top
import { evaluationAPI } from '../api/evaluationAPI';

// Add this test function inside your component
const testBackend = async () => {
  console.log('🚀 Testing backend connection...');
  
  try {
    const result = await evaluationAPI.getTeams();
    
    if (result.success) {
      alert(`✅ Connected! Found ${result.data.length} teams:\n${result.data.map(team => `• ${team.name}`).join('\n')}`);
    } else {
      alert('❌ Backend error: ' + result.error);
    }
  } catch (error) {
    alert('❌ Connection failed: ' + error.message);
  }
};

// Add a test button temporarily in your JSX
<TouchableOpacity 
  onPress={testBackend} 
  style={{padding: 15, backgroundColor: '#4CAF50', margin: 10, borderRadius: 5}}
>
  <Text style={{color: 'white', textAlign: 'center'}}>🔗 Test Backend Connection</Text>
</TouchableOpacity>