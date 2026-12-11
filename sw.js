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
// 20261211-180856-73e9b423 ve __SMMM_DOSYALAR__ değerlerini araclar/web_hazirla.py yazar (dosya yolu → özet).
const SURUM = '20261211-180856-73e9b423';
const ONEK = 'smmm4-';
const ONBELLEK = ONEK + SURUM;
const DOSYALAR = (() => {
  try {
    return JSON.parse("{\"\": \"ed847ebd9b375889deb891bac019a275\", \"apple-touch-icon-precomposed.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"apple-touch-icon.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"assets/AssetManifest.bin\": \"a35f60a1176ea7d312d5a8c36dcb89d2\", \"assets/AssetManifest.bin.json\": \"c3a762fd30fbcdea42f8fb729b1e6510\", \"assets/assets/fonts/Nunito-Bold.ttf\": \"1a025dfce6e6e03bbe31ba82277ec5ed\", \"assets/assets/fonts/Nunito-ExtraBold.ttf\": \"c5776505c7b3df3c3ca763477b795d6b\", \"assets/assets/fonts/Nunito-Regular.ttf\": \"9ecbdba35fa74f10a1a916c31649b802\", \"assets/assets/fonts/Nunito-SemiBold.ttf\": \"1506fc96971e84d1a4ca89f0d1157a88\", \"assets/assets/icerik/DEN_B01.json\": \"c0fb62c6a38c9d294e73de82d3e932ac\", \"assets/assets/icerik/DEN_B02.json\": \"57425bcaf22cc2cc54d43b48ffd08acc\", \"assets/assets/icerik/DEN_B03.json\": \"b7ec31780f6435a65adaaf813e677cc1\", \"assets/assets/icerik/DEN_B04.json\": \"0d24ffecd3876b2b347d2ba7eb95a3c7\", \"assets/assets/icerik/DEN_B05.json\": \"1ebf72c24e81e34710c863155bcf2a29\", \"assets/assets/icerik/DEN_B06.json\": \"7bdc9ea982c45ec829869742081bdc1e\", \"assets/assets/icerik/DEN_B07.json\": \"82cc244af8f170ff1148bff96f474858\", \"assets/assets/icerik/DEN_B08.json\": \"f4049fe55327934dbc335f540f776cb2\", \"assets/assets/icerik/DEN_D1.json\": \"fa8084710348602dd2787cfefc751508\", \"assets/assets/icerik/DEN_D2.json\": \"403442de63466c07839e7978cec4afc3\", \"assets/assets/icerik/DEN_D3.json\": \"7613edba503d79c2fd0278a00a619bae\", \"assets/assets/icerik/DEN_D4.json\": \"b083d33e80dd41b2be21fd05307d143a\", \"assets/assets/icerik/DEN_D5.json\": \"61f6da899943babc1957f37f95b4e786\", \"assets/assets/icerik/DEN_T2026_1.json\": \"9fe6e71126799c729b2a266a90016b4a\", \"assets/assets/icerik/DEN_T2026_2.json\": \"e8796ee289bc2b987f0ce8a6d971414d\", \"assets/assets/icerik/DEN_T2026_3.json\": \"8a1c627a604d99836753b69de2971a14\", \"assets/assets/icerik/FM_B01.json\": \"0b6b3486c6d07e1e850fd3ef684e0b9d\", \"assets/assets/icerik/FM_B01_EK.json\": \"5a649bbb9d9a462a036449694fb7ba1c\", \"assets/assets/icerik/FM_B02.json\": \"a4f9c7e33dac76b053af676acd19968e\", \"assets/assets/icerik/FM_B03.json\": \"1721918a26b501cc45caac062bde103a\", \"assets/assets/icerik/FM_B04.json\": \"1b483dd51f9e89a93b7c95fe827e4c00\", \"assets/assets/icerik/FM_B05.json\": \"1b8a10a67111deaf2077837b2ec4d6f3\", \"assets/assets/icerik/FM_B06.json\": \"d6b181e99c8a29273434ac38b95f47fd\", \"assets/assets/icerik/FM_B07.json\": \"03a3f54b73fc7dd1baf4fe38f753113b\", \"assets/assets/icerik/FM_B08.json\": \"82cf4a9b0bc0a00a9ccabeac7200ebce\", \"assets/assets/icerik/FM_D1.json\": \"76103c29b7b55b40b23c67da4b9a8a71\", \"assets/assets/icerik/FM_D2.json\": \"ece65169ea8c34ce53241fc727376e6d\", \"assets/assets/icerik/FM_D3.json\": \"44675b5508ad268ab843bfce0db48fa3\", \"assets/assets/icerik/FM_D4.json\": \"26a690116721e65108ec43d6d07cd192\", \"assets/assets/icerik/FM_D5.json\": \"7ed98c6c9ed3ef8ca38411bc9d269ec4\", \"assets/assets/icerik/FM_T2026_1.json\": \"b52e2dcb18e3a286e9aff1959436121d\", \"assets/assets/icerik/FM_T2026_2.json\": \"65d551f88f2e88177d310e684e1795a5\", \"assets/assets/icerik/FM_T2026_3.json\": \"9ded0c5c4a5d1d4f5063eb549d64dd4e\", \"assets/assets/icerik/FTA_B01.json\": \"62c5fd6da03e22dedef3d4806bd41c17\", \"assets/assets/icerik/FTA_B02.json\": \"5d22adcab8f2b19d6d907b60f63706a0\", \"assets/assets/icerik/FTA_B03.json\": \"aab39399dfa61611dee8cbd6e9e6c6b2\", \"assets/assets/icerik/FTA_B04.json\": \"647a5e1d79f19aff9d956d3f5033f642\", \"assets/assets/icerik/FTA_B05.json\": \"fc7cf5129ad68c57e8d72172bdff173a\", \"assets/assets/icerik/FTA_B06.json\": \"809a1b79057827e616bad1c42b4a9bb6\", \"assets/assets/icerik/FTA_B07.json\": \"2a55b49b1601cccc44289dde3ac102cc\", \"assets/assets/icerik/FTA_B08.json\": \"49fe83167494a293a029ea69759615b1\", \"assets/assets/icerik/FTA_D1.json\": \"4af2ebbc02fafd2a4586bb9d98887edf\", \"assets/assets/icerik/FTA_D2.json\": \"657f498d5462aa45952119922f2a4765\", \"assets/assets/icerik/FTA_D3.json\": \"462ab406cbfb598c05b26fb1d0e2c827\", \"assets/assets/icerik/FTA_D4.json\": \"ba6419d16e6762a31234ed09b9f47df7\", \"assets/assets/icerik/FTA_D5.json\": \"4ecadd99ba1ddd97033550ca1941eb38\", \"assets/assets/icerik/FTA_T2026_1.json\": \"c7eac8e1dedc2cc0406307608c708b1f\", \"assets/assets/icerik/FTA_T2026_2.json\": \"40e0df4bf4eec9170f13b7792775fe5a\", \"assets/assets/icerik/FTA_T2026_3.json\": \"369ede191575e600d082cfdacbd5f96b\", \"assets/assets/icerik/HUK_B01.json\": \"98582fd2505384a63246f2b9035255ad\", \"assets/assets/icerik/HUK_B02.json\": \"dddcfc23131ef915d49e5973bfcef8a6\", \"assets/assets/icerik/HUK_B03.json\": \"3c4d36890999a02b3b892d91ad7e6f55\", \"assets/assets/icerik/HUK_B04.json\": \"52e6e3cbecab9e94194ba3587e609e13\", \"assets/assets/icerik/HUK_B05.json\": \"f0fda98ef2ff6f4885b87b5556369dde\", \"assets/assets/icerik/HUK_B06.json\": \"9c79481fa8656c2a1fb8934a81ac05f2\", \"assets/assets/icerik/HUK_B07.json\": \"b1e4817b00389b65fc96a387ba23b897\", \"assets/assets/icerik/HUK_B08.json\": \"a1a5640fb00a8e2e7ac386ae6533e62c\", \"assets/assets/icerik/HUK_B09.json\": \"3eab39b4938cbdab64fd541d57313834\", \"assets/assets/icerik/HUK_D1.json\": \"f3d6d6ea5dc8cb5b36d303df0c995b67\", \"assets/assets/icerik/HUK_D2.json\": \"2ab3d9c94246344eefb9fcf6d27c0f30\", \"assets/assets/icerik/HUK_D3.json\": \"3d5b42dd107ed69ff880df8845b01367\", \"assets/assets/icerik/HUK_D4.json\": \"e76fbe9376655726cad8a14b9078949d\", \"assets/assets/icerik/HUK_D5.json\": \"e91b52129f619f25443eda11698c09fd\", \"assets/assets/icerik/HUK_T2026_1.json\": \"feb2d177333f23b7eb57a77a2ed41c08\", \"assets/assets/icerik/HUK_T2026_2.json\": \"17914fd2d29c0c998ecefcd49059badf\", \"assets/assets/icerik/HUK_T2026_3.json\": \"12726a53932a8a1a8acc3293ca10b52e\", \"assets/assets/icerik/kaynaklar.json\": \"951237024b5610e50d831653580a1153\", \"assets/assets/icerik/MAL_B01.json\": \"162ad4eb72f446b570bbbd705ce8a44f\", \"assets/assets/icerik/MAL_B02.json\": \"57c43cd406c75b2be5f6463c6220575e\", \"assets/assets/icerik/MAL_B03.json\": \"d22561774805bb6f7850c37280091590\", \"assets/assets/icerik/MAL_B04.json\": \"6df39e003974c4d388e6278c7ed1980b\", \"assets/assets/icerik/MAL_B05.json\": \"3a1ff1dc294650880ef1b962d6cd217c\", \"assets/assets/icerik/MAL_B06.json\": \"9770cb132bb349e24ac106ac35f96fe1\", \"assets/assets/icerik/MAL_B07.json\": \"f8f51ac90b591df38e326e3efe2a255b\", \"assets/assets/icerik/MAL_B08.json\": \"37409b216937758b61ddd0ef6c7605ec\", \"assets/assets/icerik/MAL_B09.json\": \"29eda14c52cd9432dcebd715b6153670\", \"assets/assets/icerik/MAL_B10.json\": \"2fec63a01c0d0b4494b85c806cddfaf6\", \"assets/assets/icerik/MAL_D1.json\": \"33d5c69fe8fd44bd2e42285dee0bd818\", \"assets/assets/icerik/MAL_D2.json\": \"8507903d954371bd28682efefd19406f\", \"assets/assets/icerik/MAL_D3.json\": \"7d7a4338f4d37ecd800873516e0e2c90\", \"assets/assets/icerik/MAL_D4.json\": \"63f76eb63c64020867c13eae106050a3\", \"assets/assets/icerik/MAL_D5.json\": \"7d6e35434d2a5fc65e1aadbe235d05e9\", \"assets/assets/icerik/MAL_T2026_1.json\": \"69b15ac393a84fcfc2e1b2c0e7a36758\", \"assets/assets/icerik/MAL_T2026_2.json\": \"6f766fc5f99a458171da48629d87a0dc\", \"assets/assets/icerik/MAL_T2026_3.json\": \"25c9940d4c7c728cc81764515965162c\", \"assets/assets/icerik/manifest.json\": \"c01598cbe262abe6b3f4c2b3503c2684\", \"assets/assets/icerik/MES_B01.json\": \"81b997f8e5e4d8d2b426f21e9982cd45\", \"assets/assets/icerik/MES_B02.json\": \"c0dcd77ffc5f771e640f02ff4f2fb6cd\", \"assets/assets/icerik/MES_B03.json\": \"34dfbb2bd46aec6d8a0496c58263ff95\", \"assets/assets/icerik/MES_B04.json\": \"97aa2b41127967ebfa1363614367b207\", \"assets/assets/icerik/MES_D1.json\": \"1bf350953fef9880541bc56fd51457f0\", \"assets/assets/icerik/MES_D2.json\": \"ec8a3cd383e9738b819c0a417b20a39f\", \"assets/assets/icerik/MES_D3.json\": \"217c337d3c510949b59d1f13de2501d3\", \"assets/assets/icerik/MES_D4.json\": \"3d301358e20667232b4dbdff05085517\", \"assets/assets/icerik/MES_D5.json\": \"475c3574e54dbe263d4447b74b07dc4b\", \"assets/assets/icerik/MES_T2026_1.json\": \"62186ce8f00feb094656240983af2c5d\", \"assets/assets/icerik/MES_T2026_2.json\": \"98cb33381b8909903d91c2e4831d575d\", \"assets/assets/icerik/MES_T2026_3.json\": \"2f3a4c5d805064cacfb8e38f4a3f3048\", \"assets/assets/icerik/REH_00.json\": \"9dd459701cc52e9ef77966aabca9d45e\", \"assets/assets/icerik/REH_01.json\": \"8939359eb4f06c2e81ae9b33d9e55325\", \"assets/assets/icerik/REH_02.json\": \"f5c4eae7477e42b37706977d723a5d9d\", \"assets/assets/icerik/REH_03.json\": \"ad2e42369f5bf60ec5b6672b6df6274c\", \"assets/assets/icerik/REH_04.json\": \"e3d887d8daf37e6fafe0788944c0e418\", \"assets/assets/icerik/REH_05.json\": \"bd53c8af79a3381f82c2a5744fb8fb76\", \"assets/assets/icerik/REH_06.json\": \"5e965a1fbaad97fd92deea4cd0d6730b\", \"assets/assets/icerik/REH_07.json\": \"d0cb90e46ac56d2cd72b49c68e134a20\", \"assets/assets/icerik/REH_08.json\": \"128b7765a547267718613f014667847b\", \"assets/assets/icerik/REH_09.json\": \"a7e14a3f34738f3d9193a2c2c520b16c\", \"assets/assets/icerik/REH_10.json\": \"470529553f4bc2f4fbcac9e2253824a5\", \"assets/assets/icerik/REH_11.json\": \"89118979b750868b65c03abe641b91e3\", \"assets/assets/icerik/SPK_B01.json\": \"c1f4c183aa5e193b6458104c8de9e5d0\", \"assets/assets/icerik/SPK_B01_EK.json\": \"89af0c900ad0ba545e84b0ea626decd4\", \"assets/assets/icerik/SPK_B02.json\": \"9cd1ffe7e358e4f7903d31dec83c602c\", \"assets/assets/icerik/SPK_B02_EK.json\": \"e3ac9c6c6e80808b167b1af82ab1c520\", \"assets/assets/icerik/SPK_B03.json\": \"0e08dbe301517b63bbeb25d9ea484008\", \"assets/assets/icerik/SPK_B03_EK.json\": \"97efbc921a23caf0a80da9dbc862318f\", \"assets/assets/icerik/SPK_B04.json\": \"43ac734758f1c94c9b9590237005193f\", \"assets/assets/icerik/SPK_B04_EK.json\": \"d65127c453387efc1aeb1fb7a4e84749\", \"assets/assets/icerik/SPK_B05.json\": \"03b62b41646bcad88773a63d5460f48d\", \"assets/assets/icerik/SPK_B05_EK.json\": \"903ddd9b5d82348951864bed2b423830\", \"assets/assets/icerik/SPK_B06.json\": \"6636c4eb1d0086c59f1d156a3cec6a83\", \"assets/assets/icerik/SPK_B06_EK.json\": \"b0d2b7779c460ab8866d01348e3472d4\", \"assets/assets/icerik/SPK_B07.json\": \"956d305b11396b10251f5e53a47d4bf9\", \"assets/assets/icerik/SPK_B07_EK.json\": \"4a2c930b4d2c8bcd274b860a9578261b\", \"assets/assets/icerik/SPK_B08.json\": \"fc3443f40cfb4a65a4d429cdb773fdbc\", \"assets/assets/icerik/SPK_B08_EK.json\": \"1b74bd207bddb1862a0d58c8f2434415\", \"assets/assets/icerik/SPK_D1.json\": \"0fd35fd9a4682e84ea77b1eb11d40f85\", \"assets/assets/icerik/SPK_D10.json\": \"d86656e4a02e0dc03d03af46c46a7001\", \"assets/assets/icerik/SPK_D2.json\": \"51ea29fdc75e910298bec6b70b93da7c\", \"assets/assets/icerik/SPK_D3.json\": \"1d7d214868637ce1ab9e58f061c0bf08\", \"assets/assets/icerik/SPK_D4.json\": \"dd739c8a3229ce1557fe13932bc6f9be\", \"assets/assets/icerik/SPK_D5.json\": \"d78db13fdd36863233cc01abe08de93b\", \"assets/assets/icerik/SPK_D6.json\": \"d931b08f5a236fae0f725e0f7222d4cd\", \"assets/assets/icerik/SPK_D7.json\": \"8eab5c881ac361a2413d568a6ee75fd0\", \"assets/assets/icerik/SPK_D8.json\": \"9ff95d3ae7e94b379ed6c3a7dd457aec\", \"assets/assets/icerik/SPK_D9.json\": \"9cadc64fe58ddbe360c3326a7b685980\", \"assets/assets/icerik/SPK_T2026_1.json\": \"e5d4d0f57e5870278fa1707c1495785e\", \"assets/assets/icerik/SPK_T2026_2.json\": \"fbee5b43ecca389751b8126476fca08a\", \"assets/assets/icerik/SPK_T2026_3.json\": \"ea7ae5ca216775c371ad46bcb041b6b0\", \"assets/assets/icerik/VER_B01.json\": \"bae2ce61d2295b37859c6ebdbe4d6c05\", \"assets/assets/icerik/VER_B01_EK.json\": \"794dcedf2937d2d1a62fe3079ef032c9\", \"assets/assets/icerik/VER_B02.json\": \"91d9341c93962c841ff97413dd8a3b78\", \"assets/assets/icerik/VER_B02_EK.json\": \"6e909b98b4486128f2a23b11f8df3adc\", \"assets/assets/icerik/VER_B03.json\": \"88363a1bfef0bfe4e8892d19c10255c5\", \"assets/assets/icerik/VER_B03_EK.json\": \"0e478dc36e4b3b1ffb8a2000fa34ae83\", \"assets/assets/icerik/VER_B04.json\": \"44b8e9c428b5ebc05e780ef96d01c084\", \"assets/assets/icerik/VER_B04_EK.json\": \"c8c7bd373f356a18744ca52620f54f25\", \"assets/assets/icerik/VER_B05.json\": \"fa38066dec3cde8dc4e71bb21d1f16c1\", \"assets/assets/icerik/VER_B05_EK.json\": \"d9708b8bc55beb7f69f565db18908142\", \"assets/assets/icerik/VER_B06.json\": \"d7af5917d49bb8601023de172e3a6bf9\", \"assets/assets/icerik/VER_B06_EK.json\": \"0f8cd6763708f468b4325495beed509e\", \"assets/assets/icerik/VER_B07.json\": \"317f5c013142117aed4afda69d605db6\", \"assets/assets/icerik/VER_B07_EK.json\": \"ae97f23c095f36dfc7a857617f2149b0\", \"assets/assets/icerik/VER_B08.json\": \"091188c9fa8e1788fd62325a4a0f1ab8\", \"assets/assets/icerik/VER_B08_EK.json\": \"2c70cb82597ddef382512d35dedbf4be\", \"assets/assets/icerik/VER_B09.json\": \"a7b336434c750dec4b970eecf2330a95\", \"assets/assets/icerik/VER_D1.json\": \"7dcd6d2d62b56a078e121bffdf6e867d\", \"assets/assets/icerik/VER_D2.json\": \"43f09d0736f65b3df9d7c655b4e09bf2\", \"assets/assets/icerik/VER_D3.json\": \"79ccfe0c1384ed763dc69548bdf10f5f\", \"assets/assets/icerik/VER_D4.json\": \"c5b9aebd2664f2a15b6ee9af8b8e3e8a\", \"assets/assets/icerik/VER_D5.json\": \"8368bed76a7eb6410bfeedb86bd35dae\", \"assets/assets/icerik/VER_T2026_1.json\": \"933e374795a78eada73e959a7d4fe635\", \"assets/assets/icerik/VER_T2026_2.json\": \"fea1833a5cde9ee469cb094af8d1bad9\", \"assets/assets/icerik/VER_T2026_3.json\": \"01b817c7370b40797f167c9b053e08ef\", \"assets/assets/simge/abacus.png\": \"85d0c6771052754de74aef75c4643dae\", \"assets/assets/simge/balance_scale.png\": \"eb15c97b92556bb2d3ced0c40a1110f8\", \"assets/assets/simge/bank.png\": \"40feb8e05d78842f4824b5e34dc25b16\", \"assets/assets/simge/bar_chart.png\": \"0d83833e992b128aa00b85220fc2f777\", \"assets/assets/simge/bookmark.png\": \"23e7f305882c70e9bc875a4bdb3bf456\", \"assets/assets/simge/books.png\": \"36f75eaa1e1a849fc950f43962b447c2\", \"assets/assets/simge/briefcase.png\": \"b1cee11c4212de4d401109251f79ee87\", \"assets/assets/simge/bullseye.png\": \"2b2a2d9eec76c5649b8207b050f9135c\", \"assets/assets/simge/card_index_dividers.png\": \"a995ccc3acb244234587675ffab838ab\", \"assets/assets/simge/chart_increasing.png\": \"dd5e6b29aa4067c5a4d9e15211949783\", \"assets/assets/simge/gear.png\": \"415296d4fadabc2e0f6593143ea63294\", \"assets/assets/simge/graduation_cap.png\": \"af7b4d07c067b9cdb4fa7b717c1c2bcb\", \"assets/assets/simge/high_voltage.png\": \"f8f9d3ed8a6f350f1e3f009fb8b3f3bc\", \"assets/assets/simge/joker.png\": \"f08837fd5257214390ed5a4dd59b6f8a\", \"assets/assets/simge/light_bulb.png\": \"df7b09aa18301507e6fb8c279df66d9a\", \"assets/assets/simge/locked_with_key.png\": \"abbbf211bc22973bd6697e18d130b1e0\", \"assets/assets/simge/magnifying_glass_tilted_left.png\": \"e8fea91e4652a36486aa9392a67873c9\", \"assets/assets/simge/memo.png\": \"bddf602ea6a0988a77ef51187a3ac8b5\", \"assets/assets/simge/newspaper.png\": \"57d73f2f7135b8ec56815285af79e4f8\", \"assets/assets/simge/open_book.png\": \"c6b7de9724d8ca47f900238d8cb34c2a\", \"assets/assets/simge/party_popper.png\": \"70a8e2f9daf1646be9e773751b7f3b6b\", \"assets/assets/simge/puzzle_piece.png\": \"c0f47e02e87bd61118985d8ab7b5f40f\", \"assets/assets/simge/seedling.png\": \"b16c51b1b36c68b87bc05b92841d3cbd\", \"assets/assets/simge/smmm_logo.png\": \"723cf28f79bc31a61cabf235b40d3c10\", \"assets/assets/simge/speaker_high_volume.png\": \"fd343b44a0fd2de6019a24a061d7954b\", \"assets/assets/simge/stopwatch.png\": \"8dc8f855072855723fde9ef8d6ce5b25\", \"assets/assets/simge/trophy.png\": \"7c4a9805f354eb2aec35063a95a40433\", \"assets/assets/simge/umbrella.png\": \"40310c005cf390796e3558d7d2a07586\", \"assets/FontManifest.json\": \"c3590eba98e4fc24363f576d7d1ed7c7\", \"assets/fonts/fallback/Roboto-Regular.ttf\": \"79e851404657dac2106b3d22ad256d47\", \"assets/fonts/MaterialIcons-Regular.otf\": \"4e57911124819e842fec4799f670b068\", \"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf\": \"9d8d1c5ec8089b5396386bd145d98f12\", \"assets/packages/material_ui/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/stretch_effect.frag\": \"ab412f07a5b9b50b67a885b24dbe1692\", \"canvaskit/canvaskit.js\": \"4719b51c8e2a4e2371c3b35286db039e\", \"canvaskit/canvaskit.wasm\": \"f3c2ff164f324217ebe1d84900110e42\", \"canvaskit/chromium/canvaskit.js\": \"b836e30a284ba783ffc91cc6adbedaa5\", \"canvaskit/chromium/canvaskit.wasm\": \"e269e717aad848981ed07db8573b4f79\", \"favicon.png\": \"5af33512d9588bed9eb0866253a56027\", \"flutter.js\": \"d2e7708f08b4a5b2a1bcd9671d2ff96f\", \"flutter_bootstrap.js\": \"d59ed08553907e376656d01a593e0e9f\", \"icons/apple-touch-icon-120.png\": \"69f9256c1030b91876f0ce4a6d4cf077\", \"icons/apple-touch-icon-152.png\": \"44c5661f1ef0dba920fde7974c457d27\", \"icons/apple-touch-icon-167.png\": \"92848d4eb96b163fefebf8162deb2f65\", \"icons/apple-touch-icon-180.png\": \"174030f7c5cd030cd96ddce489c1b025\", \"icons/apple-touch-icon.png\": \"87a6a2590b9a2bc450ea38fcc494a565\", \"icons/Icon-192.png\": \"3f8d6f4ca42cd827361a5215b84a6452\", \"icons/Icon-512.png\": \"a25ddfeb1a6e4377a84b5d1018db10a8\", \"icons/Icon-maskable-192.png\": \"6b3cd3c061afaa6519c48cb07f73712d\", \"icons/Icon-maskable-512.png\": \"f64aab3ecb9d972389717c1169da3ae3\", \"main.dart.js\": \"73e9b423c95c94ca89ddfc86db6f730d\", \"manifest.json\": \"d121bec8eced31525bd121f87c3aa25f\"}");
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
