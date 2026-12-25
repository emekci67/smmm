// SMMM Sınavı çevrimdışı çalışma (servis çalışanı). Flutter'ın kendi servis çalışanı kullanılmaz (bkz. flutter_bootstrap.js).
//  - Her sürümün KENDİ önbelleği vardır (smmm4-<sürüm>) ve uygulama yalnızca oradan açılır; internet olsa da olmasa da aynı
//    dosyalar gelir.
//  - Kurulum ya hep ya hiç: listedeki bütün dosyalar indirilip özetleri (SHA-256) doğrulanmadan yeni sürüm devreye girmez.
//    Bir dosya eksik ya da eski kalırsa kurulum başarısız sayılır, çalışan sürüm olduğu gibi kalır, sonra yeniden denenir
//    (yarıda kalan indirme kaldığı yerden sürer). Değişmeyen dosyalar önceki önbellekten kopyalanır, yeniden indirilmez.
//  - Yeni sürüm kurulunca hemen devreye girer, ama AÇIK sayfalar kendi sürümlerinin dosyalarını almayı sürdürür: her sayfa
//    sürümünü bildirir (index.html), eski sürümün önbelleği o sayfa kapanana kadar silinmez. Böylece açık bir sayfaya başka
//    sürümün dosyası karışmaz; yeni sürüm sayfa yenilenince ("Güncelle") ya da bir sonraki açılışta gelir.
// Önbelleğe giren içerik dosyaları şifrelidir; çözme anahtarı sitede bulunmaz (etkinleştirme kodundan gelir).
// 20261225-151832-0eedb8de ve __SMMM_DOSYALAR__ değerlerini araclar/web_hazirla.py yazar (dosya yolu → özet).
const SURUM = '20261225-151832-0eedb8de';
const ONEK = 'smmm4-';
const ONBELLEK = ONEK + SURUM;
const DOSYALAR = (() => {
  try {
    return JSON.parse("{\"\": \"13613259de74449e6bde33282028592a\", \"apple-touch-icon-precomposed.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"apple-touch-icon.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"assets/AssetManifest.bin\": \"2782b112a440711648e3c73766512879\", \"assets/AssetManifest.bin.json\": \"9950f0db4ff2756b688b5102bb127c74\", \"assets/assets/fonts/Nunito-Bold.ttf\": \"1a025dfce6e6e03bbe31ba82277ec5ed\", \"assets/assets/fonts/Nunito-ExtraBold.ttf\": \"c5776505c7b3df3c3ca763477b795d6b\", \"assets/assets/fonts/Nunito-Regular.ttf\": \"9ecbdba35fa74f10a1a916c31649b802\", \"assets/assets/fonts/Nunito-SemiBold.ttf\": \"1506fc96971e84d1a4ca89f0d1157a88\", \"assets/assets/icerik/DEN_B01.json\": \"7539e74f154b459209824ba099d7206c\", \"assets/assets/icerik/DEN_B02.json\": \"134457ecc9fc17b4c65ee1e18aafd748\", \"assets/assets/icerik/DEN_B03.json\": \"d58f72e96b3cc187dc17d08bbd7ff60a\", \"assets/assets/icerik/DEN_B04.json\": \"b965fc1889314375d1e363815ab2e19e\", \"assets/assets/icerik/DEN_B05.json\": \"db0aa10e3538d9ce80b75ac9ea8d2304\", \"assets/assets/icerik/DEN_B06.json\": \"6a2de0368f481724a286986c4c709eb6\", \"assets/assets/icerik/DEN_B07.json\": \"a2f9211e9935a4cde5330b802e792cec\", \"assets/assets/icerik/DEN_B08.json\": \"1155134091a1a3c6aa6e67d4b9b359b9\", \"assets/assets/icerik/DEN_D1.json\": \"48f2a3e5a8f5738f3daa452acf5271c0\", \"assets/assets/icerik/DEN_D2.json\": \"c61143a104e005748c7a4611d0a2076a\", \"assets/assets/icerik/DEN_D3.json\": \"7aa4ec270f2fecf4c68044b6122724ff\", \"assets/assets/icerik/DEN_D4.json\": \"65f82d72ea452993aec0ad16cbdf3326\", \"assets/assets/icerik/DEN_D5.json\": \"11c26c747eab682ce8b85333df0e1567\", \"assets/assets/icerik/DEN_T2026_1.json\": \"9fe6e71126799c729b2a266a90016b4a\", \"assets/assets/icerik/DEN_T2026_2.json\": \"e8796ee289bc2b987f0ce8a6d971414d\", \"assets/assets/icerik/DEN_T2026_3.json\": \"8a1c627a604d99836753b69de2971a14\", \"assets/assets/icerik/FM_B01.json\": \"b9adcb3f33e87224c98ee1bba1feffbe\", \"assets/assets/icerik/FM_B01_EK.json\": \"3d6674f953bd97450b61ee80f072b728\", \"assets/assets/icerik/FM_B02.json\": \"3593de8bbdef01717b165bcb62a21765\", \"assets/assets/icerik/FM_B03.json\": \"3cc97fa855ea00eff182b6e3f2f52afb\", \"assets/assets/icerik/FM_B04.json\": \"50c8d4b4a062c1fe434813b892ad544f\", \"assets/assets/icerik/FM_B05.json\": \"a9714d6b1251b3be6b9cbadea60756f0\", \"assets/assets/icerik/FM_B06.json\": \"79aae23887898bd9a7b314046163a8fc\", \"assets/assets/icerik/FM_B07.json\": \"672ac5d464c474b2309335bcf8768b3b\", \"assets/assets/icerik/FM_B08.json\": \"f4c95173e23394bfcf8e92ef081266eb\", \"assets/assets/icerik/FM_D1.json\": \"76103c29b7b55b40b23c67da4b9a8a71\", \"assets/assets/icerik/FM_D2.json\": \"14cd07decc89448e3529fccc13d684b3\", \"assets/assets/icerik/FM_D3.json\": \"87f6eac1c2552b206e7bccf5d4cd5f1e\", \"assets/assets/icerik/FM_D4.json\": \"57a3938c117a2fbc8dfc7cd77278410c\", \"assets/assets/icerik/FM_D5.json\": \"20b3f75f3aec3fc7167a0a3b5a35fa92\", \"assets/assets/icerik/FM_T2026_1.json\": \"b52e2dcb18e3a286e9aff1959436121d\", \"assets/assets/icerik/FM_T2026_2.json\": \"65d551f88f2e88177d310e684e1795a5\", \"assets/assets/icerik/FM_T2026_3.json\": \"9ded0c5c4a5d1d4f5063eb549d64dd4e\", \"assets/assets/icerik/FTA_B01.json\": \"18a671957f361de14dd2cd779e15ca00\", \"assets/assets/icerik/FTA_B02.json\": \"f16e45416ec4d020cd26388bdbd967c7\", \"assets/assets/icerik/FTA_B03.json\": \"80fae40c60ee5a6c1f2c6f9610482128\", \"assets/assets/icerik/FTA_B04.json\": \"134204815eb06542a12d1fe923cd5081\", \"assets/assets/icerik/FTA_B05.json\": \"b8b362705fb7e483fb7f4543a189b126\", \"assets/assets/icerik/FTA_B06.json\": \"3ab3662b2f68644b69b00601f524b759\", \"assets/assets/icerik/FTA_B07.json\": \"18fad0edc92cd3e47a39c2fd41d2c91f\", \"assets/assets/icerik/FTA_B08.json\": \"a9d07a27a3e91d490a13bcf44e4ed45d\", \"assets/assets/icerik/FTA_D1.json\": \"5157720943197ec95368c06e3f8f5c10\", \"assets/assets/icerik/FTA_D2.json\": \"149eaa7799664bec11fe5ba16a8682f8\", \"assets/assets/icerik/FTA_D3.json\": \"146c9f2549e9cf4e1138a024cc7b1638\", \"assets/assets/icerik/FTA_D4.json\": \"6610e036d66d618937ffe79681d56761\", \"assets/assets/icerik/FTA_D5.json\": \"e9ec5469b1e606ac9a67a18e18312bac\", \"assets/assets/icerik/FTA_T2026_1.json\": \"c7eac8e1dedc2cc0406307608c708b1f\", \"assets/assets/icerik/FTA_T2026_2.json\": \"40e0df4bf4eec9170f13b7792775fe5a\", \"assets/assets/icerik/FTA_T2026_3.json\": \"369ede191575e600d082cfdacbd5f96b\", \"assets/assets/icerik/HUK_B01.json\": \"db00d06812e558aa032a4ccbd8c17b57\", \"assets/assets/icerik/HUK_B02.json\": \"aa3ef8defb5986d2bd24cd68b98f5a26\", \"assets/assets/icerik/HUK_B03.json\": \"3c4932ba4b93403985661cdc46956c6c\", \"assets/assets/icerik/HUK_B04.json\": \"21e302d412859038f1b62d3f59d57366\", \"assets/assets/icerik/HUK_B05.json\": \"1d447d64a6fec6db22a6707382e3ba2b\", \"assets/assets/icerik/HUK_B06.json\": \"bf1bba6844aaba779432647112f400d8\", \"assets/assets/icerik/HUK_B07.json\": \"6d0572875f428baf66cdbbfc682feee9\", \"assets/assets/icerik/HUK_B08.json\": \"ed48715a36e7b930bfba1f4db736d1c1\", \"assets/assets/icerik/HUK_B09.json\": \"a1297eb14122a32af7e73029f308dc0f\", \"assets/assets/icerik/HUK_D1.json\": \"4acf9958d27fc7f32212a17a66c77dfe\", \"assets/assets/icerik/HUK_D2.json\": \"f518c9b4672e6643b48af21cd42aa6b5\", \"assets/assets/icerik/HUK_D3.json\": \"1cc2f37d8bdb2cc7a8930e17231928dc\", \"assets/assets/icerik/HUK_D4.json\": \"79abef5e6baf0dafbb99e54f0540a97a\", \"assets/assets/icerik/HUK_D5.json\": \"2a8c387526d1f2cfcf3a852d058f082c\", \"assets/assets/icerik/HUK_T2026_1.json\": \"78c73010a5f3451a1f330c17b4836e03\", \"assets/assets/icerik/HUK_T2026_2.json\": \"17914fd2d29c0c998ecefcd49059badf\", \"assets/assets/icerik/HUK_T2026_3.json\": \"12726a53932a8a1a8acc3293ca10b52e\", \"assets/assets/icerik/kaynaklar.json\": \"951237024b5610e50d831653580a1153\", \"assets/assets/icerik/MAL_B01.json\": \"9f79b9648a794763133b00f72fe23703\", \"assets/assets/icerik/MAL_B02.json\": \"39a86a36f14bcbf97de15c567dd4dde7\", \"assets/assets/icerik/MAL_B03.json\": \"42865fea535b017194af94d50d421ca4\", \"assets/assets/icerik/MAL_B04.json\": \"83a80a55c85d28cd6145706fee16e94f\", \"assets/assets/icerik/MAL_B05.json\": \"8fef4f4c6ae6a82c22a4e67c7402e765\", \"assets/assets/icerik/MAL_B06.json\": \"199d6a442118872336dcae8c5f1a50af\", \"assets/assets/icerik/MAL_B07.json\": \"74feaab4dd977c53e537ff12da4d367c\", \"assets/assets/icerik/MAL_B08.json\": \"740d93cdc6eec898a5c1c7e02e70601f\", \"assets/assets/icerik/MAL_B09.json\": \"6ea1f06532c1fbdf4015492db6f56e07\", \"assets/assets/icerik/MAL_B10.json\": \"c1d20825577dee74de76eaaee923e167\", \"assets/assets/icerik/MAL_D1.json\": \"eff64ccc1b2deaf4d32eaa25cf343da8\", \"assets/assets/icerik/MAL_D2.json\": \"d2afa21a8e1c79341225e6e31a52d610\", \"assets/assets/icerik/MAL_D3.json\": \"8fd3937018c8ac8e94063f21c4e64129\", \"assets/assets/icerik/MAL_D4.json\": \"bb91713330939100d93930c02ef66f5d\", \"assets/assets/icerik/MAL_D5.json\": \"0a91be03ef89fef54bf3e7e40a1b6c96\", \"assets/assets/icerik/MAL_T2026_1.json\": \"69b15ac393a84fcfc2e1b2c0e7a36758\", \"assets/assets/icerik/MAL_T2026_2.json\": \"6f766fc5f99a458171da48629d87a0dc\", \"assets/assets/icerik/MAL_T2026_3.json\": \"25c9940d4c7c728cc81764515965162c\", \"assets/assets/icerik/manifest.json\": \"a850ee74f7121813b1e50f590e492a40\", \"assets/assets/icerik/MES_B01.json\": \"b8e13f4fd1d51f7d4ca7a7accc8c5e77\", \"assets/assets/icerik/MES_B02.json\": \"235fb67c1191e567c68ce995824fd766\", \"assets/assets/icerik/MES_B03.json\": \"dd70b102fc3a1d54e9b1084f9215b33b\", \"assets/assets/icerik/MES_B04.json\": \"999113d1694e12872bf9e6120010a3ac\", \"assets/assets/icerik/MES_D1.json\": \"a759009788f96a0002e2840d3da0446c\", \"assets/assets/icerik/MES_D2.json\": \"954e6a643c08220ac19eba36911b58ac\", \"assets/assets/icerik/MES_D3.json\": \"fbc5028c9b062e9a98aa81ee350b0a95\", \"assets/assets/icerik/MES_D4.json\": \"5d0297662c8998075ee7355ba9f352dc\", \"assets/assets/icerik/MES_D5.json\": \"1a2fe22fc1fce122d223a93b5a00cbc2\", \"assets/assets/icerik/MES_T2026_1.json\": \"62186ce8f00feb094656240983af2c5d\", \"assets/assets/icerik/MES_T2026_2.json\": \"98cb33381b8909903d91c2e4831d575d\", \"assets/assets/icerik/MES_T2026_3.json\": \"2f3a4c5d805064cacfb8e38f4a3f3048\", \"assets/assets/icerik/REH_00.json\": \"cb22447ecf0e8c6399ef4ac5a8a77c0e\", \"assets/assets/icerik/REH_01.json\": \"ebe3a7933ff3f77b130091b04fda2773\", \"assets/assets/icerik/REH_02.json\": \"f5c4eae7477e42b37706977d723a5d9d\", \"assets/assets/icerik/REH_03.json\": \"68d8eaa2e499269e48c0fe0384400103\", \"assets/assets/icerik/REH_04.json\": \"e3d887d8daf37e6fafe0788944c0e418\", \"assets/assets/icerik/REH_05.json\": \"bd53c8af79a3381f82c2a5744fb8fb76\", \"assets/assets/icerik/REH_06.json\": \"5e965a1fbaad97fd92deea4cd0d6730b\", \"assets/assets/icerik/REH_07.json\": \"d0cb90e46ac56d2cd72b49c68e134a20\", \"assets/assets/icerik/REH_08.json\": \"128b7765a547267718613f014667847b\", \"assets/assets/icerik/REH_09.json\": \"947a397df78978def1641f0801c1714f\", \"assets/assets/icerik/REH_10.json\": \"470529553f4bc2f4fbcac9e2253824a5\", \"assets/assets/icerik/REH_11.json\": \"e71e02fc47110fb0dab417e7dc2a1fba\", \"assets/assets/icerik/SPK_B01.json\": \"587320aa576624e67bf09c0b2084125f\", \"assets/assets/icerik/SPK_B01_EK.json\": \"5f734fe4c099939a5e063a1bf5dfefbc\", \"assets/assets/icerik/SPK_B02.json\": \"87ec85401425ffb967708bd6a38194d8\", \"assets/assets/icerik/SPK_B02_EK.json\": \"7b5943522d1a16ddd573ca08850a6a92\", \"assets/assets/icerik/SPK_B03.json\": \"4a43ba1eded891cadd46250e216cc3d3\", \"assets/assets/icerik/SPK_B03_EK.json\": \"b25bcd3ae95bf11cd083162548da7e0f\", \"assets/assets/icerik/SPK_B04.json\": \"f4e7bf1edc4a60d707421135d3a4df7f\", \"assets/assets/icerik/SPK_B04_EK.json\": \"03da630bcde5d9b5dd424172346a9110\", \"assets/assets/icerik/SPK_B05.json\": \"85620502c8bfc3ab07419157f4dcb3ad\", \"assets/assets/icerik/SPK_B05_EK.json\": \"44e502f3c9e56732422e772578ea88bc\", \"assets/assets/icerik/SPK_B06.json\": \"356fb7a1b3ce7cf15664a4661d572c5d\", \"assets/assets/icerik/SPK_B06_EK.json\": \"f840dcc69746eadf9ddbdb84491e208d\", \"assets/assets/icerik/SPK_B07.json\": \"974717a55364dd0ddbb8345600e3b44c\", \"assets/assets/icerik/SPK_B07_EK.json\": \"1500fdad8b9161f3d522ac6af3dd40bb\", \"assets/assets/icerik/SPK_B08.json\": \"e7b737aa40300ed1e79de9f749e7228b\", \"assets/assets/icerik/SPK_B08_EK.json\": \"22ded6d7fac1d869b1b08ed6143198b4\", \"assets/assets/icerik/SPK_D1.json\": \"0040d5071f96d79e443cd979d8f28dc4\", \"assets/assets/icerik/SPK_D10.json\": \"5322bf2ca336aeb3ccc9c09e2b8f6812\", \"assets/assets/icerik/SPK_D2.json\": \"2e244f8d207f0fd860a654ebcf36d8d3\", \"assets/assets/icerik/SPK_D3.json\": \"8920bc455b2c94a2fc25f493d2d762c9\", \"assets/assets/icerik/SPK_D4.json\": \"65166aebfe2f2085fe8d0c5bb2f21b9b\", \"assets/assets/icerik/SPK_D5.json\": \"cfc6e0449c223e4ea7db76087986584d\", \"assets/assets/icerik/SPK_D6.json\": \"3bbb63701a40f0beaddbd5fb3be25bd8\", \"assets/assets/icerik/SPK_D7.json\": \"59f6e821f77c99d7a5545b7e07f5f386\", \"assets/assets/icerik/SPK_D8.json\": \"0c5be43ed962ff66777ec4fbaf3c82db\", \"assets/assets/icerik/SPK_D9.json\": \"d3edc10b9449d6dd852e1f2c60c88547\", \"assets/assets/icerik/SPK_T2026_1.json\": \"e5d4d0f57e5870278fa1707c1495785e\", \"assets/assets/icerik/SPK_T2026_2.json\": \"fbee5b43ecca389751b8126476fca08a\", \"assets/assets/icerik/SPK_T2026_3.json\": \"ea7ae5ca216775c371ad46bcb041b6b0\", \"assets/assets/icerik/VER_B01.json\": \"60b7b225826a277f581cce6763647607\", \"assets/assets/icerik/VER_B01_EK.json\": \"33e0902da0334c80197de57b684b4a7e\", \"assets/assets/icerik/VER_B02.json\": \"dae7fb2d58d123b88bc0f825fc659e21\", \"assets/assets/icerik/VER_B02_EK.json\": \"fcff90714383430714b8fa45ce498996\", \"assets/assets/icerik/VER_B03.json\": \"5dc082adab2b7880adb1c4cfac3ce4f1\", \"assets/assets/icerik/VER_B03_EK.json\": \"3f10c09e99c90e03d1b78b623c24195a\", \"assets/assets/icerik/VER_B04.json\": \"10b1f6a369c95cfd39042066c06b0850\", \"assets/assets/icerik/VER_B04_EK.json\": \"2ac4dd5c38603bb160c96cde600bba51\", \"assets/assets/icerik/VER_B05.json\": \"c9e6db9ca67fdcd9833609dc8410cc0e\", \"assets/assets/icerik/VER_B05_EK.json\": \"18a52e9a35e72188e8541a09f08a217d\", \"assets/assets/icerik/VER_B06.json\": \"90bf3fba7712ca7461a9c1d7ce9e73fe\", \"assets/assets/icerik/VER_B06_EK.json\": \"5b3c05ed36bdc77937ae6ef17d965cb2\", \"assets/assets/icerik/VER_B07.json\": \"c09af4a7eac1d306159b792e9b1c4505\", \"assets/assets/icerik/VER_B07_EK.json\": \"21470e72e530f35e3a9498c19f54c0fd\", \"assets/assets/icerik/VER_B08.json\": \"d01a2587dbe76861497f8b416ea51d2b\", \"assets/assets/icerik/VER_B08_EK.json\": \"82557d6355bc91e70ab49e0f0ee37e60\", \"assets/assets/icerik/VER_B09.json\": \"e770bb894c4f2ee87b1c528b886f2446\", \"assets/assets/icerik/VER_D1.json\": \"eba91c023eeea1ba6487de2772b33a1c\", \"assets/assets/icerik/VER_D2.json\": \"c8d153d61c9ef419133bf58c03cbfec2\", \"assets/assets/icerik/VER_D3.json\": \"a79171bd92af30f70199eb505d0aad98\", \"assets/assets/icerik/VER_D4.json\": \"c95172ca6883f1b373213e62a0234472\", \"assets/assets/icerik/VER_D5.json\": \"c665b6bad74357f9fa8cacb1d1598c08\", \"assets/assets/icerik/VER_T2026_1.json\": \"933e374795a78eada73e959a7d4fe635\", \"assets/assets/icerik/VER_T2026_2.json\": \"fea1833a5cde9ee469cb094af8d1bad9\", \"assets/assets/icerik/VER_T2026_3.json\": \"01b817c7370b40797f167c9b053e08ef\", \"assets/assets/simge/abacus.png\": \"85d0c6771052754de74aef75c4643dae\", \"assets/assets/simge/balance_scale.png\": \"eb15c97b92556bb2d3ced0c40a1110f8\", \"assets/assets/simge/bar_chart.png\": \"0d83833e992b128aa00b85220fc2f777\", \"assets/assets/simge/bookmark.png\": \"23e7f305882c70e9bc875a4bdb3bf456\", \"assets/assets/simge/books.png\": \"36f75eaa1e1a849fc950f43962b447c2\", \"assets/assets/simge/briefcase.png\": \"b1cee11c4212de4d401109251f79ee87\", \"assets/assets/simge/bullseye.png\": \"2b2a2d9eec76c5649b8207b050f9135c\", \"assets/assets/simge/card_index_dividers.png\": \"a995ccc3acb244234587675ffab838ab\", \"assets/assets/simge/chart_increasing.png\": \"dd5e6b29aa4067c5a4d9e15211949783\", \"assets/assets/simge/gear.png\": \"415296d4fadabc2e0f6593143ea63294\", \"assets/assets/simge/graduation_cap.png\": \"af7b4d07c067b9cdb4fa7b717c1c2bcb\", \"assets/assets/simge/high_voltage.png\": \"f8f9d3ed8a6f350f1e3f009fb8b3f3bc\", \"assets/assets/simge/light_bulb.png\": \"df7b09aa18301507e6fb8c279df66d9a\", \"assets/assets/simge/locked_with_key.png\": \"abbbf211bc22973bd6697e18d130b1e0\", \"assets/assets/simge/magnifying_glass_tilted_left.png\": \"e8fea91e4652a36486aa9392a67873c9\", \"assets/assets/simge/memo.png\": \"bddf602ea6a0988a77ef51187a3ac8b5\", \"assets/assets/simge/newspaper.png\": \"57d73f2f7135b8ec56815285af79e4f8\", \"assets/assets/simge/open_book.png\": \"c6b7de9724d8ca47f900238d8cb34c2a\", \"assets/assets/simge/party_popper.png\": \"70a8e2f9daf1646be9e773751b7f3b6b\", \"assets/assets/simge/smmm_logo.png\": \"723cf28f79bc31a61cabf235b40d3c10\", \"assets/assets/simge/speaker_high_volume.png\": \"fd343b44a0fd2de6019a24a061d7954b\", \"assets/assets/simge/stopwatch.png\": \"8dc8f855072855723fde9ef8d6ce5b25\", \"assets/assets/simge/trophy.png\": \"7c4a9805f354eb2aec35063a95a40433\", \"assets/FontManifest.json\": \"c3590eba98e4fc24363f576d7d1ed7c7\", \"assets/fonts/fallback/Roboto-Regular.ttf\": \"79e851404657dac2106b3d22ad256d47\", \"assets/fonts/MaterialIcons-Regular.otf\": \"8615d6f45d05d65e0de2631f8ee84ac2\", \"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf\": \"9d8d1c5ec8089b5396386bd145d98f12\", \"assets/packages/material_ui/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/stretch_effect.frag\": \"ab412f07a5b9b50b67a885b24dbe1692\", \"canvaskit/canvaskit.js\": \"4719b51c8e2a4e2371c3b35286db039e\", \"canvaskit/canvaskit.wasm\": \"f3c2ff164f324217ebe1d84900110e42\", \"canvaskit/chromium/canvaskit.js\": \"b836e30a284ba783ffc91cc6adbedaa5\", \"canvaskit/chromium/canvaskit.wasm\": \"e269e717aad848981ed07db8573b4f79\", \"favicon.png\": \"5af33512d9588bed9eb0866253a56027\", \"flutter.js\": \"d2e7708f08b4a5b2a1bcd9671d2ff96f\", \"flutter_bootstrap.js\": \"d59ed08553907e376656d01a593e0e9f\", \"icons/apple-touch-icon-120.png\": \"69f9256c1030b91876f0ce4a6d4cf077\", \"icons/apple-touch-icon-152.png\": \"44c5661f1ef0dba920fde7974c457d27\", \"icons/apple-touch-icon-167.png\": \"92848d4eb96b163fefebf8162deb2f65\", \"icons/apple-touch-icon-180.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"icons/apple-touch-icon.png\": \"87a6a2590b9a2bc450ea38fcc494a565\", \"icons/Icon-192.png\": \"3f8d6f4ca42cd827361a5215b84a6452\", \"icons/Icon-512.png\": \"a25ddfeb1a6e4377a84b5d1018db10a8\", \"icons/Icon-maskable-192.png\": \"6b3cd3c061afaa6519c48cb07f73712d\", \"icons/Icon-maskable-512.png\": \"f64aab3ecb9d972389717c1169da3ae3\", \"main.dart.js\": \"0eedb8de2f2a47c7cf2c30d86e91490f\", \"manifest.json\": \"d121bec8eced31525bd121f87c3aa25f\"}");
  } catch (_) {
    return {};
  }
})();
// Liste yazılmamışsa (geliştirme: flutter run) hiçbir isteğe karışılmaz.
const HAZIR = Object.keys(DOSYALAR).length > 0;
const KAPSAM = new URL('./', self.location).pathname; // /smmm/
// Listedeki boş yol ana sayfadır (/smmm/). Boş göreli adres sw.js'in kendisine çözüldüğü için './' olarak verilir.
const adres = (yol) => new URL(yol || './', self.location).href;
// Adres yolu (kodlanmış hâliyle) → listedeki dosya yolu.
const YOLLAR = new Map(Object.keys(DOSYALAR).map((yol) => [new URL(adres(yol)).pathname, yol]));
const ESLE = { ignoreVary: true };
// Her zaman ağdan okunanlar (servis çalışanı karışmaz).
const AGDAN = new Set(['surum.txt', 'sw.js']);
// Açık sayfaların sürümleri: istemci kimliği → "sürüm|kayıt zamanı". Servis çalışanı durup yeniden başlasa da kaybolmasın
// diye ayrı bir önbellekte tutulur; bellekteki kopya yalnızca hız içindir.
const ISTEMCI = 'smmm4i';
const istemciler = new Map();
const istemciAnahtari = (id) => adres('__istemci/' + encodeURIComponent(id));
const ES_ZAMANLI = 6;
const DENEME = 3;
const SURE = 120000;

// Chrome/Edge (Chromium) CanvasKit'in kendi sürümünü (canvaskit/chromium/) kullanır; Safari ve diğerleri canvaskit/'in kendisini.
// Kurulumda yalnızca bu tarayıcının kullanacağı indirilir (iPhone'da gereksiz 3 MB inmez); öteki istenirse ağdan alınır.
const chromium = (() => {
  try {
    const m = self.navigator.userAgentData;
    return !!(m && m.brands && m.brands.some((b) => b.brand === 'Chromium'));
  } catch (_) {
    return false;
  }
})();
const kurulacak = (yol) => !yol.startsWith('canvaskit/') || yol.startsWith('canvaskit/chromium/') === chromium;

async function ozetTutar(yanit, ozet) {
  if (!self.crypto || !self.crypto.subtle) return true;
  const h = new Uint8Array(await self.crypto.subtle.digest('SHA-256', await yanit.arrayBuffer()));
  let s = '';
  for (let i = 0; i < h.length && s.length < ozet.length; i++) s += (h[i] < 16 ? '0' : '') + h[i].toString(16);
  return s === ozet;
}

async function zamanliGetir(u, kip) {
  const k = new AbortController();
  const z = setTimeout(() => k.abort(), SURE);
  try {
    const y = await fetch(u, { cache: kip, credentials: 'same-origin', signal: k.signal });
    if (!y.ok || y.type !== 'basic') return null;
    // Gövde burada tümüyle okunur (süre sınırı indirmeyi de kapsasın); yönlendirilmiş yanıt sayfa açılışında kullanılamadığı
    // için yanıt her durumda yeniden kurulur.
    const govde = await y.arrayBuffer();
    const baslik = new Headers();
    const tur = y.headers.get('content-type');
    if (tur) baslik.set('content-type', tur);
    return new Response(govde, { status: 200, headers: baslik });
  } finally {
    clearTimeout(z);
  }
}

// Önce düz adres (tarayıcı kendi kopyasını doğrulayarak kullanır); özet tutmazsa dağıtım ağı eski kopyayı veriyordur:
// özet ekli adresle, hiçbir ara önbelleğe takılmadan yeniden istenir.
async function agdanAl(yol, ozet) {
  for (const [u, kip] of [[adres(yol), 'no-cache'], [adres(yol) + '?v=' + ozet, 'no-store']]) {
    const y = await zamanliGetir(u, kip);
    if (y && (await ozetTutar(y.clone(), ozet))) return y;
  }
  return null;
}

async function birDosya(c, yol, ozet, kaynaklar) {
  const anahtar = adres(yol);
  const var_ = await c.match(anahtar, ESLE);
  if (var_ && (await ozetTutar(var_, ozet))) return; // yarıda kalmış kurulumdan
  for (const ad of kaynaklar) {
    // Kaynak önbellek kurulum sürerken silinmiş olabilir; açmak onu boş olarak yeniden yaratır.
    if (!(await caches.has(ad))) continue;
    const eski = await (await caches.open(ad)).match(anahtar, ESLE);
    if (eski && eski.ok && (await ozetTutar(eski.clone(), ozet))) {
      await c.put(anahtar, eski);
      return;
    }
  }
  for (let d = 0; d < DENEME; d++) {
    try {
      const y = await agdanAl(yol, ozet);
      if (y) {
        await c.put(anahtar, y);
        return;
      }
    } catch (_) {}
    await new Promise((coz) => setTimeout(coz, 1500 * (d + 1)));
  }
  throw new Error('indirilemedi: ' + yol);
}

async function kur() {
  const c = await caches.open(ONBELLEK);
  const kaynaklar = (await caches.keys()).filter((ad) => ad !== ONBELLEK && ad !== ISTEMCI && ad.startsWith('smmm'));
  const yollar = Object.keys(DOSYALAR).filter(kurulacak);
  let sira = 0;
  const isci = async () => {
    while (sira < yollar.length) {
      const yol = yollar[sira++];
      await birDosya(c, yol, DOSYALAR[yol], kaynaklar);
    }
  };
  await Promise.all(Array.from({ length: ES_ZAMANLI }, isci));
  // Son denetim: kurulum sürerken önbellek silinmiş olabilir (tarayıcı yer açarken ya da başka bir sürüm devreye girerken).
  for (const yol of yollar) {
    if (!(await c.match(adres(yol), ESLE))) throw new Error('eksik: ' + yol);
  }
}

async function istemciYaz(id, surum) {
  if (!id || typeof surum !== 'string' || !/^[0-9A-Za-z_-]{1,63}$/.test(surum)) return;
  istemciler.set(id, surum);
  await (await caches.open(ISTEMCI)).put(istemciAnahtari(id), new Response(surum + '|' + Date.now()));
}

async function istemciSurumu(id) {
  if (!id) return null;
  if (istemciler.has(id)) return istemciler.get(id);
  const y = await (await caches.open(ISTEMCI)).match(istemciAnahtari(id));
  const s = y ? (await y.text()).split('|')[0] : null;
  // Bilinmeyen istemci belleğe alınmaz: sayfa sürümünü az sonra bildirebilir.
  if (s) istemciler.set(id, s);
  return s;
}

// Kapanmış sayfaların kayıtları ve artık hiçbir açık sayfanın kullanmadığı ESKİ sürüm önbellekleri silinir. Daha yeni bir
// sürümün (o sırada kurulmakta olabilir) önbelleğine dokunulmaz: sürüm damgası tarih-saatle başladığı için sıralanabilir.
async function temizle() {
  const canli = new Set((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map((c) => c.id));
  const kayitlar = await caches.open(ISTEMCI);
  const kullanilan = new Set();
  for (const istek of await kayitlar.keys()) {
    const id = decodeURIComponent(new URL(istek.url).pathname.split('/').pop());
    const y = await kayitlar.match(istek);
    const [surum, zaman] = y ? (await y.text()).split('|') : [];
    // Yeni açılan sayfa bir an için listede görünmeyebilir: yarım dakikadan yeni kayıtlar silinmez.
    if (canli.has(id) || Date.now() - (+zaman || 0) < 30000) kullanilan.add(surum);
    else {
      await kayitlar.delete(istek);
      istemciler.delete(id);
    }
  }
  for (const ad of await caches.keys()) {
    const eskiDuzen = ad.startsWith('smmm-') || ad.startsWith('bd-'); // smmm-v3 ve öncesi
    const eskiSurum = ad.startsWith(ONEK) && ad < ONBELLEK && !kullanilan.has(ad.slice(ONEK.length));
    if (eskiDuzen || eskiSurum) await caches.delete(ad);
  }
}

self.addEventListener('install', (e) => {
  // Kurulum tam ve doğrulanmışsa beklemeden devreye girilir; açık sayfalar kendi sürümlerinin dosyalarını almayı sürdürür.
  e.waitUntil(HAZIR ? kur().then(() => self.skipWaiting()) : self.skipWaiting());
});

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      if (HAZIR) {
        await temizle().catch(() => {});
        // Aynı adreste (emekci67.github.io) başka Flutter uygulamaları olabilir: Flutter'ın eski önbelleklerinden yalnızca
        // bu uygulamanın eski adreslerine (/smmm/, /smmm-sinavi/) ait kayıtlar silinir.
        for (const ad of ['flutter-app-cache', 'flutter-temp-cache', 'flutter-app-manifest']) {
          if (!(await caches.has(ad))) continue;
          const c = await caches.open(ad);
          for (const istek of await c.keys()) {
            const yol = new URL(istek.url).pathname;
            if (yol.startsWith(KAPSAM) || yol.startsWith('/smmm-sinavi/')) await c.delete(istek);
          }
        }
      }
      await self.clients.claim();
    })()
  )
);

// Sayfa ile konuşma: 'surum' → bu çalışanın sürümü; { tur: 'sayfa', surum } → sayfa kendi sürümünü bildirir.
self.addEventListener('message', (e) => {
  const v = e.data;
  if (v === 'surum' && e.ports && e.ports[0]) e.ports[0].postMessage(SURUM);
  else if (HAZIR && v && v.tur === 'sayfa' && e.source && e.source.id) {
    e.waitUntil(
      istemciYaz(e.source.id, v.surum)
        .then(temizle)
        .catch(() => {})
    );
  }
});

self.addEventListener('fetch', (e) => {
  if (!HAZIR) return;
  const istek = e.request;
  if (istek.method !== 'GET' || istek.headers.has('range')) return;
  const u = new URL(istek.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(KAPSAM)) return;
  if (AGDAN.has(u.pathname.slice(KAPSAM.length))) return;
  e.respondWith(yanitla(e, u));
});

async function yanitla(olay, u) {
  const istek = olay.request;
  // Sayfa açılışı (navigate) ve ana sayfa tek kayıttır: /smmm/, /smmm/index.html, /smmm/?... hepsi aynı kopyayı kullanır.
  const sayfa = istek.mode === 'navigate';
  const anaSayfa = sayfa || u.pathname === KAPSAM + 'index.html';
  if (sayfa) {
    // Açılan sayfa bu sürümündür (sayfa ayrıca kendisi de bildirir; eski Safari'de bu kimlik bulunmaz).
    if (olay.resultingClientId) olay.waitUntil(istemciYaz(olay.resultingClientId, SURUM).catch(() => {}));
  } else {
    // Başka (eski) sürümle açılmış sayfa, o sürümün önbelleği durdukça dosyalarını oradan alır.
    const s = await istemciSurumu(olay.clientId).catch(() => null);
    if (s && s !== SURUM && (await caches.has(ONEK + s))) {
      const y = await (await caches.open(ONEK + s)).match(anaSayfa ? adres('') : u.origin + u.pathname, ESLE);
      if (y) return y;
    }
  }
  const yol = anaSayfa ? '' : YOLLAR.get(u.pathname);
  // Listede olmayanlar (version.json…) ağdan okunur.
  if (yol === undefined) return fetch(istek);
  const anahtar = adres(yol);
  const c = await caches.open(ONBELLEK);
  const kopya = await c.match(anahtar, ESLE);
  if (kopya) return kopya;
  // Önbellekte yok (tarayıcı yer açmış ya da bu tarayıcının kullanmadığı sanılan dosya): ağdan alınır; yalnızca bu
  // sürümün dosyasıysa (özeti tutuyorsa) saklanır.
  try {
    const y = await fetch(anahtar, { cache: 'no-cache', credentials: 'same-origin' });
    if (y.ok && y.type === 'basic' && !y.redirected) {
      const k = y.clone();
      olay.waitUntil(
        ozetTutar(k.clone(), DOSYALAR[yol])
          .then((tutar) => (tutar ? c.put(anahtar, k) : null))
          .catch(() => {})
      );
    }
    return y;
  } catch (_) {
    return sayfa ? cevrimdisiSayfa() : Response.error();
  }
}

function cevrimdisiSayfa() {
  const html =
    '<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="background:#0E1322;color:#E8EAF6;font:16px/1.5 -apple-system,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px;box-sizing:border-box">' +
    '<div><h2>İnternet bağlantısı yok</h2><p>SMMM Sınavı ilk açılışta internetten indirilir. Bağlanınca yeniden deneyin; sonraki açılışlarda internetsiz de çalışır.</p>' +
    '<button onclick="location.reload()" style="border:0;border-radius:14px;padding:12px 18px;font-size:16px;background:#8C9EFF;color:#0E1322">Yeniden dene</button></div></body></html>';
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
