import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  const [name, setName] = useState('Shital'); 
  const [currentScreen, setCurrentScreen] = useState('welcome'); 
  
  // Task 2: Animal Matcher States
  const [isMatched, setIsMatched] = useState(false);
  const [showCoolDown, setShowCoolDown] = useState(false);
  const [feedbackText, setFeedbackText] = useState('Match the Shadow!'); 
  
  // Task 4: Camera Scan States
  const [cameraSnapped, setCameraSnapped] = useState(false);

  // NEW SOFT & SWEET MUSICAL SOUNDS (No harsh frequencies)
  const playSound = (type) => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      if (type === 'elephant') {
        // --- SOFT, DEEP MELODIC TONE ---
        const duration = 0.6;
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = 'sine'; // 'sine' is the softest, purest wave (zero irritation)
        osc.frequency.setValueAtTime(180, audioCtx.currentTime); // Low smooth base frequency
        osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.3);

        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);

      } else if (type === 'gardenReward') {
        // --- MAGICAL HARP CHIME (Pure Gold Success Sound) ---
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 sweet musical chords
        notes.forEach((freq, index) => {
          const osc = audioCtx.createOscillator();
          const gainNode = audioCtx.createGain();
          
          osc.type = 'sine'; // Pure smooth chime
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime + index * 0.08); // Arpeggio sequence
          
          gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime + index * 0.08);
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + index * 0.08 + 0.4);
          
          osc.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          osc.start(audioCtx.currentTime + index * 0.08);
          osc.stop(audioCtx.currentTime + index * 0.08 + 0.4);
        });

      } else if (type === 'wrong') {
        // Soft click/thud sound instead of loud buzz
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(120, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
      }
    } catch (e) {
      console.log("Audio simulation error:", e);
    }
  };

  const handleStart = () => {
    if (!name.trim()) {
      alert("Please enter a name to begin.");
      return;
    }
    setCurrentScreen('task2');
  };

  const handleWrongMatch = (animalEmoji) => {
    playSound('wrong'); 
    setFeedbackText(`Try Again! ${animalEmoji} is not a match.`);
  };

  const handleCorrectMatch = () => {
    playSound('elephant'); // Triggers new soft deep tone
    setIsMatched(true);
    setFeedbackText('✨ Elephant Unlocked! ✨');
    
    setTimeout(() => {
      setShowCoolDown(true);
    }, 2500);
  };

  const handleCameraSnap = () => {
    playSound('gardenReward'); // Triggers beautiful new magical harp chime
    setCameraSnapped(true);
  };

  return (
    <View style={[
      styles.container, 
      showCoolDown && currentScreen === 'task2' && styles.coolDownBg,
      cameraSnapped && currentScreen === 'task4' && styles.rewardGardenBg 
    ]}>
      <StatusBar style="auto" />

      {/* --- SCREEN 1: WELCOME SCREEN --- */}
      {currentScreen === 'welcome' && (
        <View style={styles.centerBox}>
          <View style={styles.headerContainer}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>Sprout Evaluation</Text>
              <Text style={styles.sproutEmoji}>🌱</Text>
            </View>
            <Text style={styles.subtitle}>Track and review performance instantly.</Text>
          </View>

          <TextInput 
            style={styles.input}
            placeholder="Enter name"
            placeholderTextColor="#a0a0a0"
            value={name}
            onChangeText={setName}
          />

          <TouchableOpacity style={styles.button} onPress={handleStart}>
            <Text style={styles.buttonText}>Start Evaluation</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* --- SCREEN 2: TASK 2 --- */}
      {currentScreen === 'task2' && (
        <View style={styles.centerBox}>
          {!showCoolDown ? (
            <>
              <Text style={styles.taskLabel}>Task 2: Animal Sound Matcher</Text>
              <Text style={styles.subtitle}>Tap the right animal face to reveal the shadow!</Text>
              
              <View style={[styles.animalBox, isMatched ? styles.animalBoxColored : styles.animalBoxShadow]}>
                <Text style={[styles.giantEmoji, !isMatched && styles.shadowOpacity]}>
                  {isMatched ? '🐘✨' : '🐘'}
                </Text>
                <Text style={styles.animalText}>{feedbackText}</Text>
              </View>

              <View style={styles.buttonRow}>
                <TouchableOpacity style={styles.gameButton} onPress={() => handleWrongMatch('🐸')}>
                  <Text style={styles.gameButtonText}>🐸</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.gameButton} onPress={handleCorrectMatch}>
                  <Text style={styles.gameButtonText}>🐘</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.gameButton} onPress={() => handleWrongMatch('🦁')}>
                  <Text style={styles.gameButtonText}>🦁</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View style={styles.centerBox}>
              <Text style={styles.giantEmoji}>😴🌱</Text>
              <Text style={styles.coolDownTitle}>Time for animals to sleep...</Text>
              <Text style={styles.coolDownText}>
                "Shh... Great job today, {name}! Let's play again tomorrow."
              </Text>
              <View style={styles.lockedGateway}>
                <Text style={styles.gatewayText}>🔒 Secure Parent Dashboard Gateway</Text>
              </View>

              <TouchableOpacity style={styles.button} onPress={() => setCurrentScreen('task4')}>
                <Text style={styles.buttonText}>Next: Task 4 (Camera Feature) ➔</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* --- SCREEN 3: TASK 4 --- */}
      {currentScreen === 'task4' && (
        <View style={styles.centerBox}>
          <Text style={[styles.taskLabel, cameraSnapped && styles.darkText]}>Task 4: Live Device Scavenger Hunt</Text>
          <Text style={[styles.subtitle, cameraSnapped && styles.darkText]}>Activity: "Snap flowers around you!"</Text>

          {!cameraSnapped ? (
            <View style={styles.cameraMock}>
              <View style={styles.cameraContent}>
                <Text style={styles.cameraScanText}>Scanning for target items... 🌸</Text>
                <TouchableOpacity style={styles.shutterButton} onPress={handleCameraSnap}>
                  <View style={styles.shutterInner} />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.rewardContainer}>
              <Text style={styles.flowerShowerText}>🌸 🌻 🌷 🌹 🌺</Text>
              <Text style={styles.giantEmoji}>🏆🌸</Text>
              <Text style={styles.successTextGarden}>Rose Flower Identified!</Text>
              <Text style={styles.rewardTextGarden}>🎯 Reward Unlocked: Master Explorer Badge Added!</Text>
              <Text style={styles.flowerShowerText}>🌺 🌹 🌷 🌻 🌸</Text>
            </View>
          )}

          {cameraSnapped && (
            <TouchableOpacity style={[styles.button, styles.gardenButton]} onPress={() => {
              setCurrentScreen('welcome');
              setIsMatched(false);
              setShowCoolDown(false);
              setFeedbackText('Match the Shadow!');
              setCameraSnapped(false);
            }}>
              <Text style={styles.buttonText}>Complete Project & Reset</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coolDownBg: {
    backgroundColor: '#1a237e', 
  },
  rewardGardenBg: {
    backgroundColor: '#fce4ec', 
  },
  centerBox: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a4331',
  },
  sproutEmoji: {
    fontSize: 30,
    marginLeft: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 20,
  },
  darkText: {
    color: '#4a148c', 
  },
  taskLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d6a4f',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    height: 56,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 18,
    color: '#000000',
    backgroundColor: '#ffffff',
    marginBottom: 20,
  },
  button: {
    width: '100%',
    height: 56,
    backgroundColor: '#2d6a4f', 
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  gardenButton: {
    backgroundColor: '#880e4f', 
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  animalBox: {
    width: 250,
    height: 180,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  animalBoxShadow: {
    backgroundColor: '#263238', 
  },
  animalBoxColored: {
    backgroundColor: '#fff9c4',
    borderWidth: 2,
    borderColor: '#fbc02d'
  },
  shadowOpacity: {
    opacity: 0.15, 
  },
  animalText: {
    color: '#ffffff',
    marginTop: 15,
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 10,
  },
  gameButton: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 50,
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  gameButtonText: {
    fontSize: 24,
  },
  coolDownTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 10,
  },
  coolDownText: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    marginVertical: 15,
    fontStyle: 'italic',
  },
  lockedGateway: {
    backgroundColor: '#0d47a1',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  gatewayText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  cameraMock: {
    width: '100%',
    height: 250,
    backgroundColor: '#111111',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  cameraContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  cameraScanText: {
    color: '#ffffff',
    fontSize: 18,
    marginBottom: 20,
  },
  shutterButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#111111',
  },
  rewardContainer: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#f8bbd0',
    shadowColor: '#d81b60',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  flowerShowerText: {
    fontSize: 24,
    marginVertical: 10,
    letterSpacing: 4,
  },
  successTextGarden: {
    color: '#ad1457',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  rewardTextGarden: {
    color: '#ff6f00',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  giantEmoji: {
    fontSize: 64,
  }
});