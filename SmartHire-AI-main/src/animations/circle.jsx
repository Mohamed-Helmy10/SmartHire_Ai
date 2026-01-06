import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CircularProgress from 'react-native-circular-progress-indicator';

export default function CircleAnimation() {
  const [value] = useState(0);

    return (

    <View style={styles.container}>

      <CircularProgress
        radius={90}
        value={value}
        textcolor="#000"
        fontsize={20}
        valueSuffix="%"
        inActiveStrokeColor='#2ecc71'
        inActiveStrokeOpacity={0.2}
      />
      
  
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

    
