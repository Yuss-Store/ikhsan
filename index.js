




import chalk from 'chalk'
import pino from 'pino'
import axios from 'axios'
import fs from 'fs'
import {
  default as makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  Browsers
} from 'baileys'
import readline from 'readline'

const NAMA_BOT = 'Monopksp'
const NAMA_OWNER = 'Ikhsan-Dev'
const NOMOR_OWNER1 = '628138049744'
const NOMOR_OWNER2 = '628987654321'
const AUTO_READ = true
const TYPING = true
const DELAY = 1000
const ONLY_GROUP = false
//🟨🟨🟨🟨🟨🟨


let activeGame = null
let gameTimeout = null
let activeLogoGame = null
let logoGameTimeout = null
let activeWarnaGame = null
let warnaGameTimeout = null



let activeAsahOtak = null
let asahOtakTimeout = null

let activeBenderaGame = null
let benderaGameTimeout = null

let activeKartunGame = null
let kartunGameTimeout = null

let activeTebakGambar = null
let tebakGambarTimeout = null


let activeSiapakahAku = null
let siapakahAkuTimeout = null

let activeTebakGame = null
let tebakGameTimeout = null

let activeSusunKata = null
let susunKataTimeout = null





//🟨🟨🟨🟨🟨🟨🟨
if (!fs.existsSync('./database')) {
  fs.mkdirSync('./database')
}

const userDbPath = './database/user.json'
function loadUserDb() {
  if (!fs.existsSync(userDbPath)) {
    fs.writeFileSync(userDbPath, JSON.stringify({}, null, 2))
  }
  return JSON.parse(fs.readFileSync(userDbPath, 'utf8'))
}
function saveUserDb(data) {
  fs.writeFileSync(userDbPath, JSON.stringify(data, null, 2))
}






//🟨🟨🟨🟨🟨🟨🟨

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function askNumber() {
  return new Promise(resolve => {
    console.log(chalk.cyan('\n╭──❏ ' + NAMA_BOT + ' BOT'))
    console.log(chalk.cyan('┃'))
    console.log(chalk.cyan('┃ ❏ Masukkan nomor WhatsApp'))
    console.log(chalk.cyan('┃ ┗ Contoh: 628123456789'))
    console.log(chalk.cyan('╰──────────────❏\n'))
    rl.question(chalk.yellow('📱 Nomor: '), resolve)
  })
}

function getUserId(msg, sender) {
  return msg.key.participant || sender
}

function isOwner(userId) {
  const number = String(userId).split('@')[0]
  return number === NOMOR_OWNER1 || number === NOMOR_OWNER2
}

function isRegistered(userId) {
  const db = loadUserDb()
  const number = String(userId).split('@')[0]
  return !!db[number]
}

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('./sessions')
  const { version } = await fetchLatestBaileysVersion()

  const sock = makeWASocket({
    auth: state,
    version,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Chrome'),
    markOnlineOnConnect: true
  })

  if (!sock.authState.creds.registered) {
    setTimeout(async () => {
      try {
        const number = await askNumber()
        let code = await sock.requestPairingCode(number)
        code = code?.match(/.{1,4}/g)?.join('-')
        console.log(chalk.black(chalk.bgGreen(' PAIRING CODE ')), chalk.white(code))
        console.log(chalk.yellow('\n📌 Masukkan kode diatas ke WhatsApp Anda\n'))
      } catch (err) {
        console.log(chalk.red('❌ Gagal pairing:', err.message))
        process.exit(1)
      }
    }, 2000)
  }





//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

  sock.ev.on('messages.upsert', async (m) => {
    const msg = m.messages[0]
    if (!msg.message) return
    if (msg.key.fromMe) return

    const sender = msg.key.remoteJid
    const userId = getUserId(msg, sender)
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text
    const isGroup = sender.endsWith('@g.us')
    const owner = isOwner(userId)

    if (ONLY_GROUP && !isGroup) return

    if (AUTO_READ) {
      await sock.readMessages([msg.key])
    }

    if (TYPING) {
      await sock.sendPresenceUpdate('composing', sender)
    }

    if (DELAY > 0) {
      await new Promise(r => setTimeout(r, DELAY))
    }

    if (!text) return

//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

// Di bagian .daftar
if (text.toLowerCase().startsWith('.daftar ')) {
  let name = text.slice(8).trim()
  if (!name) {
    await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .daftar Ikhsan' }, { quoted: msg })
    return
  }
  
  const db = loadUserDb()
  const number = String(userId).split('@')[0]
  if (db[number]) {
    await sock.sendMessage(sender, { text: '[!] Kamu sudah terdaftar!' }, { quoted: msg })
  } else {
    db[number] = { 
      name: name, 
      registeredAt: Date.now(),
      score: 0,
      win: 0,
      lose: 0
    }
    saveUserDb(db)
    await sock.sendMessage(sender, { text: '[!] Selamat! Kamu berhasil terdaftar dengan nama ' + name + '.\nSkor awal: 0\nSekarang kamu bisa menggunakan semua fitur bot.' }, { quoted: msg })
  }
  return
}


if (text.toLowerCase() === '.daftar') {
  await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .daftar Ikhsan' }, { quoted: msg })
  return
}












    if (text.toLowerCase() === '.tes') {
      await sock.sendMessage(sender, { text: '✅ Bot ' + NAMA_BOT + ' ON!' }, { quoted: msg })
      return
    }


if (text.toLowerCase() === '.owner') {
  const vcard1 = 'BEGIN:VCARD\nVERSION:3.0\nFN:' + NAMA_OWNER + '\nTEL;type=CELL;type=VOICE;waid=' + NOMOR_OWNER1 + ':' + NOMOR_OWNER1 + '\nEND:VCARD'
  await sock.sendMessage(sender, { contacts: { displayName: NAMA_OWNER, contacts: [{ vcard: vcard1 }] } }, { quoted: msg })
  return
} 





    if (text.toLowerCase() === '.idku') {
      const number = String(userId).split('@')[0]
      const db = loadUserDb()
      const isReg = db[number] ? 'Ya' : 'Tidak'
      await sock.sendMessage(sender, { text: '📱 *ID Kamu*\n┏━━━━━━━━━━━━━━━┓\n┃ 📌 Nomor: ' + number + '\n┃ ✅ Terdaftar: ' + isReg + '\n┗━━━━━━━━━━━━━━━┛' }, { quoted: msg })
      return
    }

    const registered = isRegistered(userId)
    if (!registered) {
      await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar untuk mendaftar terlebih dahulu.' }, { quoted: msg })
      return
    }


//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨
//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase() === '.tebakkalimat') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakkalimat')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const soal = response.data.data.soal
    const jawaban = response.data.data.jawaban.toLowerCase()

    activeGame = {
      soal: soal,
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      text: `🎮 *GAME TEBAK KALIMAT*\n━━━━━━━━━━━━━━━━━━━━\n📝 *Soal:* ${soal}\n⏱️ *Waktu:* 60 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!` 
    })

    activeGame.msgId = gameMsg.key.id

    gameTimeout = setTimeout(async () => {
      if (activeGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeGame.jawaban}*\nGame selesai. Ketik .tebakkalimat untuk bermain lagi.` })
        activeGame = null
        gameTimeout = null
      }
    }, 60000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakkalimat:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeGame.jawaban) {
    if (gameTimeout) {
      clearTimeout(gameTimeout)
      gameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakkalimat untuk bermain lagi!`,
      mentions: [userId]
    })

    activeGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}



//🟨🟨🟨🟨🟨🟨🟨



if (text.toLowerCase() === '.tebaklogo') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeLogoGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebaklogo')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.data.image
    const jawaban = response.data.data.data.jawaban.toLowerCase()

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeLogoGame = {
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `🎮 *GAME TEBAK LOGO*\n━━━━━━━━━━━━━━━━━━━━\n⏱️ *Waktu:* 60 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!`
    })

    activeLogoGame.msgId = gameMsg.key.id

    logoGameTimeout = setTimeout(async () => {
      if (activeLogoGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeLogoGame.jawaban}*\nGame selesai. Ketik .tebaklogo untuk bermain lagi.` })
        activeLogoGame = null
        logoGameTimeout = null
      }
    }, 60000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebaklogo:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeLogoGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeLogoGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeLogoGame.jawaban) {
    if (logoGameTimeout) {
      clearTimeout(logoGameTimeout)
      logoGameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeLogoGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebaklogo untuk bermain lagi!`,
      mentions: [userId]
    })

    activeLogoGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase() === '.tebakwarna') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeWarnaGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakwarna')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.image
    const jawaban = response.data.data.correct

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeWarnaGame = {
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `🎨 *GAME TEBAK ANGKA DALAM LINGKARAN*\n━━━━━━━━━━━━━━━━━━━━\n⏱️ *Waktu:* 60 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan angka yang kamu lihat!`
    })

    activeWarnaGame.msgId = gameMsg.key.id

    warnaGameTimeout = setTimeout(async () => {
      if (activeWarnaGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeWarnaGame.jawaban}*\nGame selesai. Ketik .tebakwarna untuk bermain lagi.` })
        activeWarnaGame = null
        warnaGameTimeout = null
      }
    }, 60000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakwarna:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeWarnaGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeWarnaGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeWarnaGame.jawaban) {
    if (warnaGameTimeout) {
      clearTimeout(warnaGameTimeout)
      warnaGameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeWarnaGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakwarna untuk bermain lagi!`,
      mentions: [userId]
    })

    activeWarnaGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}

//🟨🟨🟨🟨🟨🟨🟨




if (text.toLowerCase() === '.tebakbendera') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeBenderaGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakbendera')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.img
    const jawaban = response.data.data.name.toLowerCase()

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeBenderaGame = {
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `🏳️ *GAME TEBAK BENDERA*\n━━━━━━━━━━━━━━━━━━━━\n⏱️ *Waktu:* 90 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan nama negara!`
    })

    activeBenderaGame.msgId = gameMsg.key.id

    benderaGameTimeout = setTimeout(async () => {
      if (activeBenderaGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeBenderaGame.jawaban}*\nGame selesai. Ketik .tebakbendera untuk bermain lagi.` })
        activeBenderaGame = null
        benderaGameTimeout = null
      }
    }, 90000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakbendera:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeBenderaGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeBenderaGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeBenderaGame.jawaban) {
    if (benderaGameTimeout) {
      clearTimeout(benderaGameTimeout)
      benderaGameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeBenderaGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakbendera untuk bermain lagi!`,
      mentions: [userId]
    })

    activeBenderaGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}





//🟨🟨🟨🟨🟨🟨🟨


if (text.toLowerCase() === '.tebakkartun') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeKartunGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakkartun')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.img
    const jawaban = response.data.data.name.toLowerCase()

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeKartunGame = {
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `📺 *GAME TEBAK KARTUN*\n━━━━━━━━━━━━━━━━━━━━\n⏱️ *Waktu:* 90 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan nama kartun!`
    })

    activeKartunGame.msgId = gameMsg.key.id

    kartunGameTimeout = setTimeout(async () => {
      if (activeKartunGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeKartunGame.jawaban}*\nGame selesai. Ketik .tebakkartun untuk bermain lagi.` })
        activeKartunGame = null
        kartunGameTimeout = null
      }
    }, 90000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakkartun:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeKartunGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeKartunGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeKartunGame.jawaban) {
    if (kartunGameTimeout) {
      clearTimeout(kartunGameTimeout)
      kartunGameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeKartunGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakkartun untuk bermain lagi!`,
      mentions: [userId]
    })

    activeKartunGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}



//🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase() === '.tebakgambar') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeTebakGambar) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakgambar')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.img
    const jawaban = response.data.data.jawaban.toLowerCase()
    const deskripsi = response.data.data.deskripsi

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeTebakGambar = {
      jawaban: jawaban,
      deskripsi: deskripsi,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `🖼️ *GAME TEBAK GAMBAR*\n━━━━━━━━━━━━━━━━━━━━\n📝 *Petunjuk:* ${deskripsi}\n⏱️ *Waktu:* 90 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!`
    })

    activeTebakGambar.msgId = gameMsg.key.id

    tebakGambarTimeout = setTimeout(async () => {
      if (activeTebakGambar) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeTebakGambar.jawaban}*\nGame selesai. Ketik .tebakgambar untuk bermain lagi.` })
        activeTebakGambar = null
        tebakGambarTimeout = null
      }
    }, 90000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakgambar:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeTebakGambar && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeTebakGambar.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeTebakGambar.jawaban) {
    if (tebakGambarTimeout) {
      clearTimeout(tebakGambarTimeout)
      tebakGambarTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeTebakGambar.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakgambar untuk bermain lagi!`,
      mentions: [userId]
    })

    activeTebakGambar = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase() === '.asahotak') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeAsahOtak) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/asahotak')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const soal = response.data.data.soal
    const jawaban = response.data.data.jawaban.toLowerCase()

    activeAsahOtak = {
      soal: soal,
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      text: `🧠 *GAME ASAH OTAK*\n━━━━━━━━━━━━━━━━━━━━\n📝 *Soal:* ${soal}\n⏱️ *Waktu:* 60 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!`
    })

    activeAsahOtak.msgId = gameMsg.key.id

    asahOtakTimeout = setTimeout(async () => {
      if (activeAsahOtak) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeAsahOtak.jawaban}*\nGame selesai. Ketik .asahotak untuk bermain lagi.` })
        activeAsahOtak = null
        asahOtakTimeout = null
      }
    }, 60000)

  } catch (error) {
    console.log(chalk.red('[!] Error .asahotak:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeAsahOtak && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeAsahOtak.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeAsahOtak.jawaban) {
    if (asahOtakTimeout) {
      clearTimeout(asahOtakTimeout)
      asahOtakTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeAsahOtak.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .asahotak untuk bermain lagi!`,
      mentions: [userId]
    })

    activeAsahOtak = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨🟨



if (text.toLowerCase() === '.siapakahaku') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeSiapakahAku) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/siapakahaku')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const soal = response.data.data.soal
    const jawaban = response.data.data.jawaban.toLowerCase()

    activeSiapakahAku = {
      soal: soal,
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      text: `🕵️ *GAME SIAPAKAH AKU*\n━━━━━━━━━━━━━━━━━━━━\n📝 *Petunjuk:* ${soal}\n⏱️ *Waktu:* 70 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!`
    })

    activeSiapakahAku.msgId = gameMsg.key.id

    siapakahAkuTimeout = setTimeout(async () => {
      if (activeSiapakahAku) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeSiapakahAku.jawaban}*\nGame selesai. Ketik .siapakahaku untuk bermain lagi.` })
        activeSiapakahAku = null
        siapakahAkuTimeout = null
      }
    }, 70000)

  } catch (error) {
    console.log(chalk.red('[!] Error .siapakahaku:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeSiapakahAku && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeSiapakahAku.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeSiapakahAku.jawaban) {
    if (siapakahAkuTimeout) {
      clearTimeout(siapakahAkuTimeout)
      siapakahAkuTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeSiapakahAku.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .siapakahaku untuk bermain lagi!`,
      mentions: [userId]
    })

    activeSiapakahAku = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}




//🟨🟨🟨🟨🟨🟨🟨🟨🟨


if (text.toLowerCase() === '.tebakgame') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeTebakGame) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/tebakgame')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const imageUrl = response.data.data.img
    const jawaban = response.data.data.jawaban.toLowerCase()

    const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(imgRes.data)

    activeTebakGame = {
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      image: imageBuffer,
      caption: `🎮 *GAME TEBAK GAME*\n━━━━━━━━━━━━━━━━━━━━\n⏱️ *Waktu:* 80 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan nama game!`
    })

    activeTebakGame.msgId = gameMsg.key.id

    tebakGameTimeout = setTimeout(async () => {
      if (activeTebakGame) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeTebakGame.jawaban}*\nGame selesai. Ketik .tebakgame untuk bermain lagi.` })
        activeTebakGame = null
        tebakGameTimeout = null
      }
    }, 80000)

  } catch (error) {
    console.log(chalk.red('[!] Error .tebakgame:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeTebakGame && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeTebakGame.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeTebakGame.jawaban) {
    if (tebakGameTimeout) {
      clearTimeout(tebakGameTimeout)
      tebakGameTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeTebakGame.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .tebakgame untuk bermain lagi!`,
      mentions: [userId]
    })

    activeTebakGame = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}







//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase() === '.susunkata') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  if (activeSusunKata) {
    await sock.sendMessage(sender, { text: '[!] Masih ada game yang berjalan! Selesaikan dulu.' }, { quoted: msg })
    return
  }

  try {
    const response = await axios.get('https://api.siputzx.my.id/api/games/susunkata')
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil soal. Coba lagi nanti.' }, { quoted: msg })
      return
    }

    const soal = response.data.data.soal
    const tipe = response.data.data.tipe
    const jawaban = response.data.data.jawaban.toLowerCase()

    activeSusunKata = {
      soal: soal,
      tipe: tipe,
      jawaban: jawaban,
      pengirim: sender,
      userId: userId
    }

    const gameMsg = await sock.sendMessage(sender, { 
      text: `🔤 *GAME SUSUN KATA*\n━━━━━━━━━━━━━━━━━━━━\n📝 *Huruf:* ${soal}\n🏷️ *Tipe:* ${tipe}\n⏱️ *Waktu:* 80 detik\n━━━━━━━━━━━━━━━━━━━━\nReply pesan ini dengan jawaban kamu!`
    })

    activeSusunKata.msgId = gameMsg.key.id

    susunKataTimeout = setTimeout(async () => {
      if (activeSusunKata) {
        await sock.sendMessage(sender, { text: `⏰ *WAKTU HABIS!*\nJawaban yang benar adalah: *${activeSusunKata.jawaban}*\nGame selesai. Ketik .susunkata untuk bermain lagi.` })
        activeSusunKata = null
        susunKataTimeout = null
      }
    }, 80000)

  } catch (error) {
    console.log(chalk.red('[!] Error .susunkata:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}

if (text && activeSusunKata && msg.message.extendedTextMessage?.contextInfo?.stanzaId === activeSusunKata.msgId) {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!' }, { quoted: msg })
    return
  }

  const jawabanUser = text.toLowerCase().trim()
  
  if (jawabanUser === activeSusunKata.jawaban) {
    if (susunKataTimeout) {
      clearTimeout(susunKataTimeout)
      susunKataTimeout = null
    }

    const db = loadUserDb()
    const number = String(userId).split('@')[0]
    if (!db[number].score) db[number].score = 0
    db[number].score += 1
    saveUserDb(db)

    await sock.sendMessage(sender, { react: { text: '✅', key: msg.key } })

    await sock.sendMessage(sender, {
      text: `🎉 *SELAMAT!*\n━━━━━━━━━━━━━━━━━━━━\n✨ @${number} berhasil menjawab!\n🎯 Jawaban: *${activeSusunKata.jawaban}*\n⭐ Skor saat ini: *${db[number].score}*\n━━━━━━━━━━━━━━━━━━━━\nKetik .susunkata untuk bermain lagi!`,
      mentions: [userId]
    })

    activeSusunKata = null
  } else {
    await sock.sendMessage(sender, { react: { text: '❌', key: msg.key } })
  }
  return
}

//🟨🟨🟨🟨🟨🟨🟨🟨



if (text.toLowerCase() === '.topscore') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  const db = loadUserDb()
  const users = []
  
  for (const [number, data] of Object.entries(db)) {
    if (data.score && data.score > 0) {
      users.push({
        number: number,
        name: data.name || number,
        score: data.score
      })
    }
  }
  
  if (users.length === 0) {
    await sock.sendMessage(sender, { text: '[!] Belum ada user yang memiliki skor.' }, { quoted: msg })
    return
  }
  
  users.sort((a, b) => b.score - a.score)
  const top10 = users.slice(0, 10)
  
  let message = '🏆 *LEADERBOARD TOP SCORE*\n━━━━━━━━━━━━━━━━━━━━\n'
  
  for (let i = 0; i < top10.length; i++) {
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '📌'
    message += `${medal} ${i + 1}. *${top10[i].name}*\n`
    message += `   ⭐ Skor: ${top10[i].score}\n`
  }
  
  message += `━━━━━━━━━━━━━━━━━━━━\n`
  message += `Total pemain: ${users.length} orang`
  
  const userNumber = String(userId).split('@')[0]
  const userData = db[userNumber]
  if (userData && userData.score) {
    let rank = 1
    for (const user of users) {
      if (user.number === userNumber) break
      rank++
    }
    message += `\n\n📊 *Skor kamu:* ${userData.score}\n🏅 *Peringkat:* ${rank} dari ${users.length}`
  }
  
  await sock.sendMessage(sender, { text: message }, { quoted: msg })
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨



if (text.toLowerCase() === '.tt' || text.toLowerCase() === '.tiktok') {
  await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .tt https://vt.tiktok.com/xxxxx' }, { quoted: msg })
  return
}

if (text.toLowerCase().startsWith('.tt ') || text.toLowerCase().startsWith('.tiktok ')) {
  let url = ''
  if (text.toLowerCase().startsWith('.tt ')) {
    url = text.slice(4).trim()
  } else if (text.toLowerCase().startsWith('.tiktok ')) {
    url = text.slice(8).trim()
  }
  
  if (!url) {
    await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .tt https://vt.tiktok.com/xxxxx' }, { quoted: msg })
    return
  }
  
  try {
    await sock.sendMessage(sender, { text: '⏳ Mengambil video...' }, { quoted: msg })
    
    const apiUrl = `https://api.siputzx.my.id/api/d/tiktok?url=${encodeURIComponent(url)}`
    const response = await axios.get(apiUrl)
    
    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Gagal mengambil video' }, { quoted: msg })
      return
    }
    
    const media = response.data.data.media
    let videoUrl = null
    let title = response.data.data.title || 'TikTok Video'
    let author = response.data.data.author || 'Unknown'
    
    for (let m of media) {
      if (m.quality === 'SD' && (m.url || m.backup)) {
        videoUrl = m.url || m.backup
        break
      }
    }
    
    if (!videoUrl) {
      await sock.sendMessage(sender, { text: '[!] Tidak ditemukan link video' }, { quoted: msg })
      return
    }
    
    const videoRes = await axios.get(videoUrl, { responseType: 'arraybuffer' })
    const videoBuffer = Buffer.from(videoRes.data)
    const caption = `🎬 *TikTok Video*\n📝 Title: ${title}\n👤 Author: ${author}`
    
    await sock.sendMessage(sender, { video: videoBuffer, caption: caption }, { quoted: msg })
    
  } catch (error) {
    console.log(chalk.red('[!] Error .tt:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨

if (text.toLowerCase().startsWith('.play ')) {
  let query = text.slice(6).trim()
  if (!query) {
    await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .play rindu sendiri' }, { quoted: msg })
    return
  }

  try {
    await sock.sendMessage(sender, { text: '⏳ Mencari audio...' }, { quoted: msg })

    const searchUrl = `https://api.nexray.eu.cc/downloader/spotifyplay?q=${encodeURIComponent(query)}`
    const response = await axios.get(searchUrl)

    if (!response.data.status) {
      await sock.sendMessage(sender, { text: '[!] Tidak ditemukan hasil untuk query tersebut' }, { quoted: msg })
      return
    }

    const result = response.data.result
    const title = result.title
    const artist = result.artist
    const duration = result.duration
    const thumbnail = result.thumbnail
    const downloadUrl = result.download_url


    const audioRes = await axios.get(downloadUrl, { responseType: 'arraybuffer' })
    const audioBuffer = Buffer.from(audioRes.data)

    const thumbRes = await axios.get(thumbnail, { responseType: 'arraybuffer' })
    const thumbBuffer = Buffer.from(thumbRes.data)

    const caption = `🎵 *${title}*\n👤 *Artist:* ${artist}\n⏱️ *Duration:* ${duration}`

    await sock.sendMessage(sender, { image: thumbBuffer, caption: caption }, { quoted: msg })
    await sock.sendMessage(sender, { audio: audioBuffer, mimetype: 'audio/mpeg', ptt: false }, { quoted: msg })

  } catch (error) {
    console.log(chalk.red('[!] Error .play:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan. Coba lagi nanti.' }, { quoted: msg })
  }
  return
}


//🟨🟨🟨🟨🟨🟨🟨🟨🟨


if (text.toLowerCase() === '.iqc') {
  await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .iqc hai' }, { quoted: msg })
  return
}

if (text.toLowerCase().startsWith('.iqc ')) {
  let query = text.slice(5).trim()
  if (!query) {
    await sock.sendMessage(sender, { text: '[!] Masukkan teks!\nExample: .iqc hai' }, { quoted: msg })
    return
  }
  try {
    await sock.sendMessage(sender, { text: 'Loading....' }, { quoted: msg })

    const apiUrl = `https://api.nexray.eu.cc/maker/iqc?text=${encodeURIComponent(query)}`
    const response = await axios.get(apiUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(response.data)
    
    await sock.sendMessage(sender, { image: imageBuffer, caption: `IQC: ${query}` }, { quoted: msg })
  } catch (error) {
    console.log(chalk.red('[!] Error .iqc:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan, cek log Termux' }, { quoted: msg })
  }
  return
}



//🟨🟨🟨🟨🟨🟨🟨🟨🟨🟨


if (text.toLowerCase() === '.nulis') {
  await sock.sendMessage(sender, { text: '[!] Contoh penggunaan: .nulis halo' }, { quoted: msg })
  return
}

if (text.toLowerCase().startsWith('.nulis ')) {
  let query = text.slice(7).trim()
  if (!query) {
    await sock.sendMessage(sender, { text: '[!] Masukkan teks!\nExample: .nulis halo' }, { quoted: msg })
    return
  }
  try {
    await sock.sendMessage(sender, { text: 'Loading....' }, { quoted: msg })

    const apiUrl = `https://api.nexray.eu.cc/maker/nulis?text=${encodeURIComponent(query)}`
    const response = await axios.get(apiUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(response.data)
    
    await sock.sendMessage(sender, { image: imageBuffer, caption: `Nulis: ${query}` }, { quoted: msg })
  } catch (error) {
    console.log(chalk.red('[!] Error .nulis:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan, cek log Termux' }, { quoted: msg })
  }
  return
}









































































































































































































































































if (text.toLowerCase() === '.menu') {
  const cekDaftar = isRegistered(userId)
  if (!cekDaftar) {
    await sock.sendMessage(sender, { text: '[!] Kamu belum terdaftar!\nKetik .daftar nama kamu untuk mendaftar terlebih dahulu.' }, { quoted: msg })
    return
  }

  try {
    const imageUrl = 'https://files.catbox.moe/ypkg7h.jpg'
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const imageBuffer = Buffer.from(response.data)
    
    const uptime = process.uptime()
    const hours = Math.floor(uptime / 3600)
    const minutes = Math.floor((uptime % 3600) / 60)
    const seconds = Math.floor(uptime % 60)
    const runtime = `${hours} jam ${minutes} menit ${seconds} detik`
    
    const caption = `▲ Creator : *${NAMA_OWNER}*
▲ Number : *${NOMOR_OWNER1}*
▲ Nama Bot : *${NAMA_BOT}*
▲ Version : *1.0.0*
▲ Mode : Public
▲ Runtime : ${runtime}

╭─────────────────────➤
│╭─▣「 *FITUR BOT* 」▣─╮
││ ❑ .daftar
││ ❑ .owner
││ ❑ .tebakkalimat
││ ❑ .tebaklogo
││ ❑ .tebakwarna
││ ❑ .tebakbendera
││ ❑ .tebakkartun
││ ❑ .tebakgambar
││ ❑ .asahotak
││ ❑ .siapakahaku
││ ❑ .tebakgame
││ ❑ .susunkata
││ ❑ .topscore
││ ❑ .tiktok
││ ❑ .play
││ ❑ .nulis
││ ❑ .iqc
│╰─➤
╰─────┈➤

『 *© 2026 ${NAMA_OWNER}* 』`
    
    await sock.sendMessage(sender, { image: imageBuffer, caption: caption }, { quoted: msg })
  } catch (error) {
    console.log(chalk.red('[!] Error .menu:'))
    console.log(chalk.red(error.message))
    await sock.sendMessage(sender, { text: '[!] Terjadi kesalahan saat menampilkan menu' }, { quoted: msg })
  }
  return
}



//🟨🟨🟨🟨🟨🟨
})





  sock.ev.on('connection.update', async (update) => {
    const { connection } = update

    if (connection === 'open') {
      console.clear()
      console.log(chalk.green('\n✅ WhatsApp Connected!'))
      console.log(chalk.yellow(`🤖 Bot: ${sock.user.id.split(':')[0]}`))
      console.log(chalk.cyan(`📛 Nama Bot: ${NAMA_BOT}`))
      console.log(chalk.magenta(`👤 Owner: ${NAMA_OWNER}`))
      console.log(chalk.green('━━━━━━━━━━━━━━━━━━━━━━━━━━\n'))
      console.log(chalk.green('✨ Bot ' + NAMA_BOT + ' siap digunakan!'))
    }

    if (connection === 'close') {
      console.log(chalk.red('❌ Koneksi putus, restarting...'))
      startBot()
    }
  })

  sock.ev.on('creds.update', saveCreds)
}

startBot()













//🟨🟨🟨🟨🟨
