import { AppRegistry } from 'react-native';
import App from './App';
AppRegistry.registerComponent('FinancialTrackerApp', () => App);
AppRegistry.runApplication('FinancialTrackerApp', {
  rootTag: document.getElementById('root'),
});