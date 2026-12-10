# French (fr) keyword glossary

Register: `vous`. Market: France first, checked against Belgium (`gl=be`) and Canada
(`gl=ca`) where the term was in doubt; the suggestions matched. Evidence comes from
Google autocomplete (`hl=fr&gl=fr`, 10 December 2026), the French titles of
ihateaudio.app (`/fr/<tool>/`), 123apps (audio-joiner.com/fr, online-audio-converter.com/fr)
and usage. vocalremover.org/fr was behind a bot check and was not read.

Notes on usage that apply to every page:

- French searchers write "audio" as a noun ("couper un audio", "compresser audio") as
  often as "fichier audio". Use both; do not force "fichier sonore".
- "en ligne" and "gratuit" are the two modifiers on almost every suggestion. Put "en
  ligne" in titles; "gratuit" goes in the title or the description, not both.
- "musique" and "chanson" are the native words for "song"; "morceau" is a variant.
- Accents are dropped in a large part of the queries ("reduire", "separer"). Write
  correct French on the page; the slug has no accents anyway.

## audio-trimmer
slug: couper-audio
name: Couper un fichier audio
head term: couper audio
variants: couper mp3 ; couper une musique ; couper un audio en ligne gratuit
source: autocomplete "couper audio" (en ligne, mp3, gratuit), "couper mp3" (en ligne, gratuit en ligne), "couper une musique" (mp3, en ligne); ihateaudio.app H1 "Couper l'audio"; gl=be and gl=ca give the same list

## audio-joiner
slug: fusionner-audio
name: Fusionner des fichiers audio
head term: fusionner audio
variants: fusionner mp3 ; fusionner musique ; assembler mp3
source: autocomplete "fusionner mp3" (en ligne gratuit), "fusionner audio" (en ligne), "joindre fichiers audio" redirects to "fusionner fichiers audio"; 123apps audio-joiner.com/fr title "Fusionner des chansons en ligne, fusionner des mp3"; ihateaudio.app uses "Assembler l'audio"

## audio-splitter
slug: diviser-audio
name: Diviser un fichier audio en plusieurs parties
head term: diviser audio
variants: diviser mp3 en plusieurs pistes ; couper un audio en plusieurs parties ; couper une musique en plusieurs morceaux
source: autocomplete "diviser audio" (en ligne, en 2, en deux), "diviser mp3" (en plusieurs pistes), "couper un audio" (en plusieurs parties, en deux); ihateaudio.app H1 "Diviser l'audio"

## silence-remover
slug: supprimer-silences
name: Supprimer les silences d'un audio
head term: supprimer les silences audio
variants: supprimer les blancs d'un audio ; supprimer silence audio en ligne ; enlever les blancs audio
source: autocomplete "supprimer les silences" (audio en ligne, audio), "supprimer silence audio" (en ligne), "supprimer les blancs" (d'un audio), "supprimer blanc audio"; ihateaudio.app H1 "Supprimer le silence"

## fade-in-out
slug: fondu-audio
name: Ajouter un fondu audio en entrée et en sortie
head term: fondu audio
variants: fondu entrant et sortant ; fondu en ouverture et en fermeture ; ajouter un fondu mp3
source: autocomplete "fondu audio" (en ligne, gratuit), "fondu entrant" / "fondu sortant" (both suggest "fondu entrant et sortant"), "fondu en ouverture", "ajouter fondu mp3"; ihateaudio.app H1 "Fondu audio entrant et sortant"

## audio-reverser
slug: inverser-audio
name: Inverser un audio
head term: inverser audio
variants: mettre un audio à l'envers ; lire une musique à l'envers ; inverser son en ligne
source: autocomplete "inverser audio" (en ligne), "inverser son" (en ligne), "mettre un audio à l'envers", "lire une musique à l'envers", "écouter une musique à l'envers"; ihateaudio.app H1 "Inverser le son"

## audio-looper
slug: audio-en-boucle
name: Mettre un audio en boucle
head term: mettre un audio en boucle
variants: boucler une musique ; musique en boucle ; répéter un audio
source: autocomplete "mettre en boucle" (mostly Spotify and video players), "boucler une musique", "musique en boucle", "boucle audio" (taken by the hearing-loop sense, "boucle audio magnétique"); ihateaudio.app slug and H1 "Audio en boucle". Weak evidence: no clean tool query exists.

## crossfade-joiner
slug: fondu-enchaine
name: Fondu enchaîné entre deux musiques
head term: fondu enchaîné
variants: enchaîner deux musiques ; transition entre deux musiques ; mixer deux musiques en ligne
source: autocomplete "fondu enchaîné" (musique; also Spotify settings), "transition entre deux musiques", "enchainer 2 musiques", "mixer deux musiques" (en ligne, ensemble)

## audio-converter
slug: convertisseur-audio
name: Convertisseur audio
head term: convertisseur audio
variants: convertir audio ; convertir un fichier audio en ligne ; convertisseur audio gratuit
source: autocomplete "convertisseur audio" (gratuit, en mp3), "convertir audio"; 123apps online-audio-converter.com/fr title "Convertisseur Audio en Ligne"; ihateaudio.app H1 "Convertir l'audio"

## mp3-converter
slug: convertir-en-mp3
name: Convertir en MP3
head term: convertir en mp3
variants: convertir wav en mp3 ; convertir m4a en mp3 ; convertisseur mp3
source: autocomplete "convertir en mp3" (gratuit en ligne, en ligne), "convertisseur mp3", "convertir wav en mp3" (gratuit en ligne), "convertir en m4a" returns "m4a en mp3", "convertir en ogg" returns "ogg en mp3", "convertir en flac" returns "flac en mp3"

## wav-converter
slug: convertir-en-wav
name: Convertir en WAV
head term: convertir mp3 en wav
variants: convertir en wav ; convertir m4a en wav ; convertisseur wav
source: autocomplete "convertir mp3 en wav" (gratuit, gratuit en ligne, 16 bit), "convertir en wav" (gratuit, en ligne), "convertir m4a en wav"

## m4a-converter
slug: convertir-en-m4a
name: Convertir en M4A
head term: convertir mp3 en m4a
variants: convertir en m4a ; convertisseur mp3 en m4a ; transformer mp3 en m4a
source: autocomplete "convertir mp3 en m4a" (gratuit, mac), "convertisseur mp3 en m4a", "convertisseur audio en m4a", "transformer mp3 en m4a"

## ogg-converter
slug: convertir-en-ogg
name: Convertir en OGG
head term: convertir mp3 en ogg
variants: convertir audio en ogg ; convertisseur ogg ; convertir wav en ogg
source: autocomplete "convertir mp3 en ogg" (gratuit), "convertir audio en ogg", "convertisseur en ogg". Most OGG queries go the other way ("ogg en mp3"); that intent belongs to mp3-converter.

## flac-converter
slug: convertir-en-flac
name: Convertir en FLAC
head term: convertir en flac
variants: convertir mp3 en flac ; convertir wav en flac ; convertisseur audio en flac
source: autocomplete "convertir mp3 en flac" (gratuit), "convertisseur audio en flac", "convertir fichier audio en flac"; "convertir en flac" mostly completes to "flac en mp3" (mp3-converter intent)

## video-to-audio
slug: extraire-audio-video
name: Extraire l'audio d'une vidéo
head term: extraire l'audio d'une vidéo
variants: convertir mp4 en mp3 ; extraire le son d'une vidéo ; convertir vidéo en audio
source: autocomplete "extraire l'audio d'une vidéo" (mp4, iphone), "extraire le son d'une vidéo" (en mp3, mp4), "convertir mp4 en mp3" (gratuit, en ligne), "convertir vidéo en audio" (mp3, en ligne), "extraire mp3 de mp4"; ihateaudio.app H1 "Extraire l'audio de la vidéo"

## audio-compressor
slug: compresser-audio
name: Compresser un fichier audio
head term: compresser audio
variants: compresser mp3 ; réduire la taille d'un fichier audio ; compresser un fichier audio en ligne
source: autocomplete "compresser audio" (mp3, m4a, en ligne), "compresser mp3" (en ligne, pour whatsapp), "réduire la taille d'un fichier audio" (gratuit, en ligne), "compresser fichier audio"; gl=be and gl=ca match; ihateaudio.app H1 "Compresser l'audio"

## sample-rate-converter
slug: frequence-echantillonnage
name: Changer la fréquence d'échantillonnage
head term: fréquence d'échantillonnage
variants: convertir 44100 en 48000 ; convertir un audio en 48 kHz ; rééchantillonnage audio
source: autocomplete "fréquence d'échantillonnage" (44100 hz, son), "convertir 44100 en 48000", "convertir audio a 48khz", "convertir audio a 44100 hz", "rééchantillonnage audio". The tool query is small in French; the slug carries the noun that people know.

## send-audio-on-whatsapp
slug: envoyer-audio-whatsapp
name: Envoyer un long audio sur WhatsApp
head term: envoyer un fichier audio volumineux sur whatsapp
variants: compresser un fichier audio pour whatsapp ; compresser mp3 pour whatsapp ; fichier audio trop lourd whatsapp
source: autocomplete "envoyer fichier audio volumineux" → "comment envoyer un fichier audio volumineux sur whatsapp", "compresser un fichier audio pour whatsapp", "compresser mp3 pour whatsapp", "fichier audio trop lourd"

## send-audio-on-discord
slug: envoyer-audio-discord
name: Envoyer un audio sur Discord
head term: envoyer un audio sur discord
variants: fichier trop volumineux discord ; envoyer un fichier trop volumineux sur discord ; limite de taille discord
source: autocomplete "envoyer audio discord" → "envoyer un audio sur discord", "fichier trop volumineux discord", "comment envoyer un fichier trop volumineux sur discord"

## send-audio-by-email
slug: envoyer-audio-par-mail
name: Envoyer un fichier audio lourd par mail
head term: envoyer un fichier audio lourd par mail
variants: envoyer fichier mp3 par mail ; comment envoyer un fichier audio trop lourd par mail ; envoyer un gros fichier audio
source: autocomplete "envoyer fichier audio par mail" (envoyer un fichier audio lourd par mail, envoyer fichier mp3 par mail, comment envoyer un fichier audio trop lourd par mail), "envoyer gros fichier audio". "mail" is the France and Belgium word; "courriel" (Québec) can go once in the body.

## volume-booster
slug: augmenter-volume-audio
name: Augmenter le volume d'un audio
head term: augmenter le volume audio
variants: augmenter le volume mp3 en ligne ; augmenter le son d'un audio ; amplifier le son
source: autocomplete "augmenter le volume mp3" (en ligne, sans saturation), "augmenter volume audio en ligne", "augmenter le son d'un audio" (en ligne gratuit), "monter le son mp3", "amplifier son"; ihateaudio.app H1 "Modifier le volume"

## audio-normalizer
slug: normaliser-audio
name: Normaliser le volume d'un audio
head term: normaliser audio
variants: normaliser mp3 ; normaliser le volume mp3 ; normalisation audio lufs
source: autocomplete "normaliser audio" (en ligne, en ligne gratuit, normalisation audio spotify), "normaliser mp3" (en ligne, normaliser volume mp3), "normalisation audio lufs"; ihateaudio.app H1 "Normaliser la sonie" (too technical for searchers)

## bass-booster
slug: bass-booster
name: Bass booster : augmenter les basses
head term: bass booster
variants: augmenter les basses ; bass booster mp3 ; booster les basses en ligne
source: autocomplete "bass booster" (online, gratuit, mp3), "augmenter les basses" (mostly device settings: Windows, AirPods, Deezer). French users type the English term for the tool; the French phrase goes in H1 and body.

## dynamic-compressor
slug: compresseur-dynamique
name: Compresseur de dynamique audio
head term: compresseur dynamique audio
variants: compresseur audio en ligne ; compresseur voix ; compression dynamique du son
source: autocomplete "compresseur dynamique" (audio), "compression dynamique du son", "compresseur voix" (gratuit, studio); "compresseur audio" is split between file-size intent (mp3, m4a, wav) and dynamics intent (analogique, occasion), see Collisions

## stereo-to-mono
slug: stereo-en-mono
name: Convertir stéréo en mono
head term: convertir stéréo en mono
variants: mono en stéréo ; convertisseur stéréo en mono ; séparer canal gauche et droit
source: autocomplete "convertir stéréo en mono" (en ligne, audacity), "convertisseur stereo en mono", "transformer stereo en mono", "mono en stéréo"

## speed-changer
slug: changer-vitesse-audio
name: Changer la vitesse d'un audio
head term: changer vitesse audio
variants: accélérer un audio ; ralentir un audio ; modifier vitesse audio en ligne
source: autocomplete "changer vitesse audio" (en ligne), "modifier vitesse audio" (en ligne gratuit), "accélérer audio" (en ligne), "ralentir audio" (en ligne, mp3), "accélérer une musique" (en ligne); ihateaudio.app H1 "Changer la vitesse audio"

## pitch-shifter
slug: changer-tonalite
name: Changer la tonalité d'une musique
head term: changer tonalité
variants: changer la tonalité d'une chanson ; modifier tonalité mp3 ; transposer une chanson
source: autocomplete "changer tonalité" (mp3, mp3 en ligne gratuit, musique gratuit, morceau), "changer la tonalité d'une chanson" (en ligne gratuit), "modifier tonalité" (mp3, chanson, en ligne), "transposer chanson" (en ligne); gl=be and gl=ca match. "Hauteur" (ihateaudio.app H1 "Changer la hauteur audio") gets almost no queries; use it once in the body for the technical sense.

## tempo-changer
slug: changer-tempo
name: Changer le tempo sans changer la tonalité
head term: changer tempo musique
variants: changer bpm musique ; ralentir une musique sans changer la tonalité ; modifier tempo musique en ligne
source: autocomplete "changer tempo" (mp3, audio), "modifier tempo musique" (en ligne), "changer bpm musique" (en ligne), "ralentir musique sans changer tonalité" (logiciel pour ...)

## slowed-reverb
slug: slowed-reverb
name: Créer un slowed + reverb
head term: slowed reverb
variants: slowed and reverb maker ; musique slowed reverb ; slowed reverb en ligne
source: autocomplete "slowed reverb" (generator, maker, online), "slowed and reverb" (maker, online), "musique slowed" (reverb). The English term is the native term; no French form exists.

## nightcore-maker
slug: nightcore
name: Créer une version nightcore
head term: nightcore maker
variants: nightcore maker en ligne ; musique nightcore ; créer un nightcore
source: autocomplete "nightcore" (musique, maker, studio), "nightcore maker" (online, free). English term is the native term.

## voice-changer
slug: modificateur-de-voix
name: Modificateur de voix
head term: modificateur de voix
variants: changeur de voix ; changer sa voix ; transformer sa voix
source: autocomplete "modificateur de voix" (gratuit, en ligne, gratuit en ligne), "changeur de voix" (gratuit, avec effets, gratuit en ligne), "changer sa voix", "transformer voix", "voix robot"

## reverb-adder
slug: ajouter-reverb
name: Ajouter de la réverbération
head term: ajouter reverb
variants: ajouter de la réverbération ; effet reverb voix ; reverb en ligne
source: autocomplete "ajouter reverb" (en ligne, video), "reverb voix" (effet reverb voix), "effet de réverbération"; ihateaudio.app H1 "Ajouter une réverbération". Searchers write "reverb", not "réverbération"; use both.

## echo-adder
slug: ajouter-echo
name: Ajouter de l'écho
head term: effet écho audio
variants: ajouter de l'écho ; effet écho voix ; ajouter un écho en ligne
source: autocomplete "effet écho" (audio, voix, premiere pro, capcut), "ajouter echo" (voix, sur video, ajouter de l'écho), "écho voix"

## 8d-audio-maker
slug: audio-8d
name: Convertir une musique en 8D
head term: audio 8d
variants: convertir musique en 8d ; convertisseur 8d ; son 8d
source: autocomplete "audio 8d" (converter, online, maker), "convertir en 8d" (convertisseur en 8d, convertir musique en 8d, convertir audio en 8d), "musique 8d", "son 8d"

## equalizer
slug: egaliseur-audio
name: Égaliseur audio en ligne
head term: égaliseur audio
variants: égaliseur en ligne ; égaliseur mp3 en ligne ; égaliseur de son
source: autocomplete "égaliseur" (audio, de son), "égaliseur audio" (gratuit en ligne), "égaliseur en ligne" (son en ligne, mp3 en ligne, musique en ligne), "égaliseur mp3"; ihateaudio.app H1 "Égaliseur audio"

## stereo-widener
slug: elargir-stereo
name: Élargir l'image stéréo
head term: élargisseur stéréo
variants: stereo widener en ligne ; élargir la stéréo ; spatialisation sonore
source: weak. Autocomplete has no French tool query: "élargir stéréo" and "élargissement stéréo" return nothing, "élargisseur stéréo" exists once, "stereo widener" returns plugin queries in English, "spatialisation son" is a related noun. Choose by usage in French audio forums and plugin descriptions.

## ringtone-maker
slug: sonnerie-iphone
name: Créer une sonnerie iPhone
head term: créer sonnerie iphone
variants: créer une sonnerie ; mettre une musique en sonnerie iphone ; sonnerie m4r
source: autocomplete "créer sonnerie" (en ligne, iphone, android; iPhone comes first), "créer sonnerie iphone" (en ligne), "créer une sonnerie iphone à partir d'un mp3", "mettre une musique en sonnerie iphone" (gratuitement), "sonnerie m4r" (iphone); gl=be and gl=ca match

## android-ringtone-maker
slug: sonnerie-android
name: Créer une sonnerie Android
head term: mettre une musique en sonnerie android
variants: créer sonnerie android ; mettre une musique en sonnerie samsung ; sonnerie personnalisée android
source: autocomplete "mettre une musique en sonnerie android" (youtube, spotify), "mettre une musique en sonnerie samsung", "créer sonnerie android", "sonnerie personnalisée" (samsung, android)

## voice-recorder
slug: enregistreur-vocal
name: Enregistreur vocal en ligne
head term: enregistreur vocal en ligne
variants: enregistreur audio en ligne gratuit ; dictaphone en ligne ; enregistrer sa voix en ligne
source: autocomplete "enregistreur vocal" (gratuit, en ligne), "enregistreur audio en ligne" (gratuit), "dictaphone en ligne" (gratuit), "enregistrer sa voix" (en ligne), "enregistrer audio en ligne"; ihateaudio.app H1 "Enregistreur vocal"

## bpm-detector
slug: detecteur-bpm
name: Détecteur de BPM
head term: trouver bpm musique
variants: détecteur bpm en ligne ; bpm d'une musique ; tempo d'une chanson
source: autocomplete "trouver bpm" (musique, musique en ligne, d'une musique), "détecteur bpm" (en ligne, gratuit), "bpm d'une musique" (en ligne, tempo d'une musique), "bpm musique" (en ligne)

## key-finder
slug: trouver-tonalite
name: Trouver la tonalité d'une chanson
head term: trouver la tonalité d'une chanson
variants: détecteur de tonalité ; trouver tonalité musique en ligne ; tonalité d'une musique
source: autocomplete "trouver la tonalité d'une chanson" (en ligne), "trouver tonalité musique" (en ligne, morceau), "détecteur de tonalité" (en ligne, musique), "tonalité d'une musique"

## loudness-meter
slug: mesure-lufs
name: Mesurer les LUFS d'un audio
head term: mesure lufs en ligne
variants: lufs meter ; analyseur lufs ; mesurer niveau sonore
source: autocomplete "mesurer lufs" (mesure lufs en ligne, comment mesurer lufs), "lufs" (meter, analyser, spotify, youtube), "lufs meter" (online), "mesurer niveau sonore". "LUFS" is the term; "sonie" is not typed.

## waveform-generator
slug: forme-d-onde
name: Créer une image de forme d'onde
head term: forme d'onde audio
variants: image de forme d'onde ; générateur de forme d'onde ; waveform png
source: weak. Autocomplete "forme d'onde" (audio, sonore), "générateur de forme d'onde" (shows the lab-instrument sense), "image forme d'onde" returns nothing, "waveform" (free). Page must say "image" and "PNG" close to the head term so the intent is clear.

## vocal-remover
slug: supprimer-voix
name: Supprimer la voix d'une chanson
head term: supprimer la voix d'une chanson
variants: enlever la voix d'une chanson ; vocal remover gratuit ; séparer voix et musique
source: autocomplete "supprimer la voix d'une chanson" (en ligne, gratuit), "enlever la voix d'une chanson" / "enlever voix chanson" (en ligne gratuit; gl=be and gl=ca match), "supprimer voix" (musique en ligne gratuit, mp3), "vocal remover" (gratuit, gratuit en ligne), "séparer voix et musique" (gratuit, en ligne gratuit sans inscription), "créer une version instrumentale", "faire un karaoké"; ihateaudio.app H1 "Séparer la voix et l'accompagnement"

## acapella-extractor
slug: extraire-voix
name: Extraire la voix d'une chanson (a cappella)
head term: extraire la voix d'une chanson
variants: isoler la voix d'une chanson ; isoler voix musique ; acapella extractor
source: autocomplete "extraire voix" (d'une musique, mp3, musique gratuit), "extraire la voix d'une chanson" (en ligne, gratuit), "isoler voix" (audio, musique gratuit, ia), "isoler la voix d'une chanson" / "d'une musique", "acapella" (extractor)

## stem-splitter
slug: separer-pistes
name: Séparer les pistes d'une chanson
head term: séparer les pistes d'une chanson
variants: séparateur de pistes audio ; séparer les instruments d'une musique ; séparer pistes audio ia
source: autocomplete "séparer pistes" (audio, mp3, musique), "séparer les pistes d'une chanson" / "d'une musique", "séparateur de pistes" (audio, audio gratuit, ia), "séparer instruments" (ia, les instruments d'une musique en ligne). "stem" is not used in French queries (returns botany and medicine).

## audio-transcriber
slug: transcrire-audio
name: Transcrire un audio en texte
head term: transcrire audio en texte
variants: convertir audio en texte ; transcription audio gratuite ; audio en texte
source: autocomplete "transcrire audio" (en texte gratuit, en texte gratuit en ligne, whatsapp), "transcription audio" (en texte gratuit, en texte français gratuit), "audio en texte" (gratuit en ligne, ia), "convertir audio en texte" (gratuit, en ligne gratuit); gl=be and gl=ca match; ihateaudio.app H1 "Transcrire l'audio"

## subtitle-generator
slug: generateur-sous-titres
name: Générateur de sous-titres
head term: générateur sous-titres
variants: sous-titres automatiques ; générer un fichier srt ; générer des sous-titres vidéo gratuit
source: autocomplete "générateur sous titres" (automatiques, video, ia, en ligne gratuit), "sous-titres automatiques", "générer sous titres" (automatiquement gratuit, vidéo gratuit), "générer srt" (générer fichier srt)

## noise-remover
slug: supprimer-bruit-de-fond
name: Supprimer le bruit de fond d'un audio
head term: supprimer bruit de fond audio
variants: enlever bruit de fond audio ; réduire bruit audio en ligne ; nettoyer un audio
source: autocomplete "supprimer bruit de fond" (audio gratuit, audio en ligne gratuit), "enlever bruit de fond" (audio, audio en ligne), "réduire bruit audio" (en ligne), "nettoyer audio" (en ligne gratuit, ia), "débruitage audio"; ihateaudio.app H1 "Réduire le bruit"

## Shared terms

Use these words on every page. Interface text speaks to the visitor as `vous`.
Buttons use the infinitive ("Télécharger"), not the imperative ("Téléchargez").

| English | French |
|---|---|
| file | fichier |
| files | fichiers |
| audio file | fichier audio |
| choose file / choose files | Choisir un fichier / Choisir des fichiers |
| add files | Ajouter des fichiers |
| drop (verb, drag and drop) | déposer (glisser-déposer) |
| Drop an audio file here | Déposez un fichier audio ici |
| Drop your audio files here | Déposez vos fichiers audio ici |
| Drop a video or audio file here | Déposez un fichier vidéo ou audio ici |
| Drop the file anywhere | Déposez le fichier n'importe où |
| export | exporter |
| download | Télécharger |
| selection | sélection |
| selection start / selection end | début de la sélection / fin de la sélection |
| start (of a file) | début |
| end (of a file) | fin |
| jump to start / jump to end | Aller au début / Aller à la fin |
| cut points | points de coupe |
| fade in | fondu en entrée |
| fade out | fondu en sortie |
| fade (noun) | fondu |
| crossfade | fondu enchaîné |
| bitrate | débit binaire (kbit/s); "bitrate" may follow once in brackets |
| quality | qualité |
| format | format |
| output format | format de sortie |
| waveform | forme d'onde |
| preview | aperçu (verb: écouter un aperçu) |
| play | Lire |
| pause | Pause |
| loop playback | Lire en boucle |
| clear | Effacer |
| remove file and start over | Retirer le fichier et recommencer |
| run again | Relancer |
| dismiss | Fermer |
| zoom / zoom in / zoom out | Zoom / Zoom avant / Zoom arrière |
| zoom to the selection | Zoomer sur la sélection |
| loading | Chargement |
| reading file | Lecture du fichier |
| processing | Traitement en cours |
| encoding | Encodage |
| starting | Démarrage |
| try reloading the page | Essayez de recharger la page. |
| mono | mono |
| stereo | stéréo |
| channel / left / right | canal / gauche / droite |
| sample rate | fréquence d'échantillonnage |
| loudness | niveau sonore (with LUFS: "loudness en LUFS" is acceptable once) |
| volume | volume |
| gain | gain |
| peak / true peak | crête / crête réelle (true peak) |
| pitch | tonalité (musical); hauteur (technical, body text only) |
| tempo | tempo |
| speed | vitesse |
| semitone | demi-ton |
| key (musical) | tonalité |
| vocals | voix (chant) |
| instrumental | instrumental (noun: une instrumentale, une version instrumentale) |
| stem | piste (séparée) |
| track | piste (in a file or a mix); morceau (a song) |
| song | chanson / musique |
| part | partie |
| settings | Réglages |
| reset | Réinitialiser |
| upload (we do not) | envoyer sur un serveur / mettre en ligne |
| in your browser | dans votre navigateur |
| nothing is uploaded | rien n'est envoyé |
| no signup | sans inscription |
| free | gratuit |
| online | en ligne |
| ringtone | sonnerie |
| subtitles / captions | sous-titres |
| transcription | transcription |
| background noise | bruit de fond |
| model (AI) | modèle |
| equalised | égalisé |
| audio waveform (aria label) | Forme d'onde audio |

## Collisions

| Pair | Shared term | Split |
|---|---|---|
| audio-compressor / dynamic-compressor | "compresser audio", "compresseur audio" | audio-compressor takes the verb "compresser audio" and "réduire la taille d'un fichier audio" (dominant intent: smaller file; suggestions add mp3, m4a, whatsapp). dynamic-compressor takes "compresseur dynamique audio" and "compresseur voix". The bare noun "compresseur audio" is mixed (mp3, m4a vs analogique, occasion); dynamic-compressor uses it as a variant only. |
| speed-changer / tempo-changer | "accélérer / ralentir une musique" | speed-changer takes "changer vitesse audio", "accélérer audio", "ralentir audio". tempo-changer takes "changer tempo musique", "changer bpm musique", "ralentir une musique sans changer la tonalité". |
| vocal-remover / acapella-extractor | "voix", "séparer voix et musique" | vocal-remover takes "supprimer / enlever la voix d'une chanson" and "séparer voix et musique" (dominant intent: karaoke or instrumental). acapella-extractor takes "extraire / isoler la voix d'une chanson". |
| vocal-remover / stem-splitter | "séparer" | stem-splitter takes "séparer les pistes" and "séparer les instruments"; vocal-remover keeps "séparer voix et musique". |
| audio-converter / mp3-converter | "convertisseur audio en mp3" | audio-converter takes "convertisseur audio" and "convertir audio" (any format). mp3-converter takes "convertir en mp3", "convertisseur mp3" and every "X en mp3" query, including the reversed "ogg en mp3", "flac en mp3", "m4a en mp3". |
| mp3-converter / video-to-audio | "convertir mp4 en mp3" | video-to-audio takes "mp4 en mp3", "vidéo en mp3" and "extraire l'audio d'une vidéo". mp3-converter does not use "mp4". |
| audio-converter / audio-transcriber | "convertisseur audio en texte", "convertir audio en texte" | audio-transcriber takes every "en texte" query. audio-converter never says "texte". |
| ringtone-maker / android-ringtone-maker | "créer une sonnerie", "mettre une musique en sonnerie" | ringtone-maker (iPhone) takes the bare "créer une sonnerie" and "créer sonnerie iphone" (iPhone is first in the suggestions and is the harder job, M4R). android-ringtone-maker takes "mettre une musique en sonnerie android / samsung" and "créer sonnerie android". |
| pitch-shifter / key-finder | "tonalité" | pitch-shifter takes "changer / modifier la tonalité". key-finder takes "trouver la tonalité" and "détecteur de tonalité". |
| tempo-changer / bpm-detector | "bpm" | tempo-changer takes "changer bpm". bpm-detector takes "trouver bpm" and "détecteur bpm". |
| audio-trimmer / audio-splitter | "couper un audio en deux / en plusieurs parties" | audio-trimmer takes "couper audio", "couper mp3", "couper une musique". audio-splitter takes "diviser audio" and every "en deux", "en plusieurs parties / morceaux" query. |
| fade-in-out / crossfade-joiner | "fondu" | fade-in-out takes "fondu audio" and "fondu entrant et sortant". crossfade-joiner takes "fondu enchaîné" and "transition entre deux musiques". |
| audio-joiner / crossfade-joiner | "fusionner / mixer deux musiques" | audio-joiner takes "fusionner audio / mp3 / musique". crossfade-joiner takes "mixer deux musiques" and "enchaîner deux musiques". |
| audio-normalizer / loudness-meter | "lufs" | audio-normalizer takes "normaliser" plus "lufs". loudness-meter takes "mesurer / mesure lufs" and "lufs meter". |
| volume-booster / audio-normalizer | "volume" | volume-booster takes "augmenter le volume". audio-normalizer takes "normaliser". |
| audio-compressor / send-audio-on-whatsapp | "compresser un fichier audio pour whatsapp" | send-audio-on-whatsapp takes every query that names WhatsApp. audio-compressor names WhatsApp only as a use case in the body. |
| speed-changer / nightcore-maker / slowed-reverb | "accélérer / ralentir une musique" | speed-changer keeps the generic verbs. nightcore-maker and slowed-reverb keep their English genre names. |
| reverb-adder / echo-adder | "écho", "réverbération" | reverb-adder takes "reverb" and "réverbération". echo-adder takes "écho" and "delay". |
| silence-remover / noise-remover | "supprimer" | silence-remover takes "silences" and "blancs". noise-remover takes "bruit de fond". |

## Category names

| id | English | French |
|---|---|---|
| cut | Cut & join | Couper et assembler |
| convert | Convert | Convertir |
| send | Send it somewhere | Envoyer un fichier |
| volume | Volume & loudness | Volume et niveau sonore |
| speed | Speed & pitch | Vitesse et tonalité |
| effects | Effects | Effets |
| utility | Utility & analysis | Utilitaires et analyse |
| ai | AI studio | Studio IA |
