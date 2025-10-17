import React from 'react';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

export default function App() {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        {/* HEADER */}
        <View style={styles.header}>
          <ImageBackground
            source={{
              uri: 'https://cdn-04.9rayti.com/rsrc/cache/widen_224/uploads/2012/07/LOGO-EMSI.png',
            }}
            resizeMode="contain"
            style={styles.emsiLogo}
          />
          <Text style={styles.title}>
            CARTE {'\n'} D'ETUDIANT{'\n'} 2024-2025
            </Text>
        </View>

    
        <View style={styles.body}>
     
          <View style={styles.infoContainer}>
            <Text style={styles.name}>Nom : <Text style={styles.value}>Douae</Text></Text>
            <Text style={styles.name}>Prénom : <Text style={styles.value}>Tbibi</Text></Text>
                        <Text style={styles.name}>Niveau : <Text style={styles.value}>3eme Annee IIR</Text></Text>
            <Text style={styles.name}>CIN : <Text style={styles.value}>BL333333</Text></Text>
            <Text style={styles.name}>Matricule : <Text style={styles.value}>C-2025-000237</Text></Text>

          </View>
               <Image
            source={{ uri: '' }}
            style={styles.profileImg}
          />
        
        </View>
         

     
        <Text style={styles.address}> 380 Boulevard Brahim Roudani - Casablanca</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e2e8f0',
  },

  card: {
    width: 380,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 6, 
  },

  header: {
    flexDirection: 'row',          
    justifyContent: 'center',      
    gap: 15,                       
    marginBottom: 20,
  },

  emsiLogo: {
    width: 120,
    height: 60,
    marginRight: 75,
  
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a8654',
    marginTop: 5,
    textAlign: 'center',
    lineHeight: 22,
  },

  body: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 12,
  },

  profileImg: {
    width: 90,
    height: 90,
    borderWidth: 2,
    borderColor: 'rgba(0, 0, 0, 1)',
  },

  infoContainer: {
    flex: 1,
    paddingLeft: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 4,
  },



  value: {
    color: 'black',
    fontWeight: '300',
  },

  address: {
    fontSize: 13,
    color: '#1a8654',
    marginTop: 5,
    textAlign: 'center',
  },
});
