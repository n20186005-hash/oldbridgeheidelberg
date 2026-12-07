import type { GuideLocale, GuideSlug } from './attraction-guides';

export const legacyAttractionFaq = {
  philosophenweg: {
    de: [
      ['Von welcher Seite starte ich, wenn ich den Schlangenweg meiden möchte?', 'Fahren Sie nach Neuenheim und nehmen Sie von dort den weniger steilen Zugang zur Hangstraße. Der Weg liegt weiterhin am Hang.'],
      ['Wo bekomme ich Brücke und Schloss gemeinsam aufs Foto?', 'Halten Sie an einer freien Aussichtsstelle am Philosophenweg. Von dort liegt die Brücke vor dem Altstadtufer, während das Schloss oberhalb der Dächer zu sehen ist.'],
    ],
    en: [
      ['Where should I start to avoid the Schlangenweg steps?', 'Head to Neuenheim and take the gentler approach to the hillside road from there. The walk itself is still on a slope.'],
      ['Where can I photograph the bridge and castle together?', 'Stop at an unobstructed viewpoint on the Philosophers’ Walk. The bridge sits in front of the Old Town bank and the castle rises above the rooftops.'],
    ],
    zh: [
      ['想避开蛇径石阶，从哪边上去？', '先到诺伊恩海姆，再从当地坡度较缓的道路上山。小径本身仍在山坡上。'],
      ['哪里能把老桥和城堡一起拍进去？', '沿哲学家小径找一处视线开阔的平台。画面前方是老桥和老城河岸，城堡在屋顶上方。'],
    ],
  },
  heiliggeistkirche: {
    de: [
      ['Wie komme ich von der Alten Brücke zur Kirche?', 'Gehen Sie am südlichen Brückenende durch das Brückentor und folgen Sie der Steingasse bis zum Marktplatz.'],
      ['Was lohnt sich bei einem kurzen Besuch von außen?', 'Sehen Sie sich vom Marktplatz aus die hohen gotischen Fenster an und umrunden Sie die Kirche ein Stück. Aus den Seitengassen wirkt das Verhältnis von Kirchenbau und Platz anders.'],
    ],
    en: [
      ['How do I get to the church from the Old Bridge?', 'Go through the Bridge Gate at the south end of the bridge and follow Steingasse to Market Square.'],
      ['What can I see on a short exterior visit?', 'Look up at the tall Gothic windows from Market Square, then walk partway around the church. The side lanes give a different view of how the building sits on the square.'],
    ],
    zh: [
      ['从老桥怎么走到圣灵教堂？', '从老桥南端穿过老桥门，沿 Steingasse 步行到集市广场。'],
      ['只看外观，哪些细节值得停下来？', '先在集市广场抬头看哥特式高窗，再绕到侧巷，从斜角观察教堂和广场的尺度关系。'],
    ],
  },
  schloss: {
    de: [
      ['Welche Bergbahnstation gehört zum Schloss?', 'Steigen Sie am Kornmarkt in die Bergbahn ein und an der Station Schloss aus. Für den Königstuhl fahren Sie über Molkenkur weiter.'],
      ['Welche Stationen passen in einen kurzen Schlossbesuch?', 'Beginnen Sie im Schlosshof und vergleichen Sie die Fassaden. Gehen Sie danach zur Aussichtsterrasse für den Blick über Altstadt und Neckar.'],
    ],
    en: [
      ['Which funicular stop serves the castle?', 'Board at Kornmarkt and get off at Schloss. For the Königstuhl summit, continue via Molkenkur.'],
      ['What should I see on a short castle visit?', 'Start in the courtyard and compare its façades, then head to the terrace for views over the Old Town and the Neckar.'],
    ],
    zh: [
      ['坐缆车到哪一站参观城堡？', '从 Kornmarkt 缆车下站出发，在 Schloss 站下车。若还要去王座山山顶，再经 Molkenkur 换乘。'],
      ['只有一小段时间，城堡里怎么看？', '先到庭院比较不同建筑立面，再走到观景露台俯瞰老城屋顶与内卡河。'],
    ],
  },
  koenigstuhl: {
    de: [
      ['Muss ich für die Fahrt bis zum Gipfel umsteigen?', 'Fahren Sie vom Kornmarkt über die Station Schloss bis Molkenkur. Dort steigen Sie in den oberen Bahnabschnitt zum Königstuhl um.'],
      ['Was eignet sich für einen kurzen Aufenthalt am Gipfel?', 'Gehen Sie von der Bergstation zuerst zum Aussichtspunkt. Für eine kurze Waldrunde nehmen Sie einen Weg in Stationsnähe und kehren auf demselben Weg zurück.'],
    ],
    en: [
      ['Do I need to change funiculars to reach the summit?', 'Ride from Kornmarkt via Schloss to Molkenkur. Change there to the upper section for Königstuhl.'],
      ['What can I do on a short stop at the summit?', 'Start at the viewpoint near the upper station. For a short woodland walk, choose a path near the station and return the same way.'],
    ],
    zh: [
      ['坐缆车去王座山山顶要换乘吗？', '从 Kornmarkt 下站上车，经 Schloss 站到 Molkenkur，再换乘上段缆车去山顶。'],
      ['山顶只停一会儿，怎样走比较顺？', '从上站先去附近观景点。如果想走一小段森林步道，可选车站附近的路线，沿原路返回。'],
    ],
  },
  altstadt: {
    de: [
      ['Wo beginne ich den Rundgang, wenn ich von der Alten Brücke komme?', 'Gehen Sie durch das Brückentor und die Steingasse zum Marktplatz. Von dort führt die Hauptstraße weiter Richtung Universitätsplatz.'],
      ['Wie komme ich vom Marktplatz zur Bergbahn?', 'Gehen Sie vom Marktplatz zum benachbarten Kornmarkt. Dort liegt die Talstation der Bergbahn zum Schloss.'],
    ],
    en: [
      ['Where should I start the walk if I’m coming from the Old Bridge?', 'Go through the Bridge Gate and follow Steingasse to Market Square. From there, take Hauptstraße towards University Square.'],
      ['How do I get from Market Square to the funicular?', 'Walk to neighbouring Kornmarkt. The lower station for the castle funicular is on that square.'],
    ],
    zh: [
      ['从老桥过来，老城步行从哪里开始？', '穿过老桥门，沿 Steingasse 到集市广场，再沿 Hauptstraße 往大学广场方向走。'],
      ['从集市广场怎么接上去城堡的缆车？', '从集市广场步行到相邻的 Kornmarkt 谷物市场广场，那里就是城堡缆车下站。'],
    ],
  },
  universitaet: {
    de: [
      ['Was kann ich sehen, wenn ich nur kurz am Universitätsplatz bin?', 'Beginnen Sie vor der Fassade der Alten Universität am Universitätsplatz. Für einen kurzen Außenrundgang gehen Sie anschließend um das Gebäude zur Augustinergasse.'],
      ['Was unterscheidet den Besuch im Universitätsmuseum vom Besuch im Karzer?', 'Das Museum zeigt die Geschichte der Universität. Im Karzer stehen die bemalten Arrestzellen und die Spuren des studentischen Alltags im Mittelpunkt.'],
    ],
    en: [
      ['What can I see if I only have a short stop at University Square?', 'Start with the Old University façade on University Square. For a short exterior walk, continue around the building to Augustinergasse.'],
      ['How does the university museum differ from the Student Jail?', 'The museum covers the university’s history. The jail focuses on the painted cells and the traces students left behind.'],
    ],
    zh: [
      ['在大学广场只短暂停留，可以看什么？', '先在广场上看老大学正面。若想顺便走一小圈，再沿建筑外侧绕到 Augustinergasse。'],
      ['大学博物馆和学生禁闭室各看什么？', '大学博物馆介绍校史；学生禁闭室主要看旧牢房、墙画和学生留下的字迹。'],
    ],
  },
  brueckentor: {
    de: [
      ['Wo lassen sich beide Türme gemeinsam fotografieren?', 'Gehen Sie ein Stück auf die Alte Brücke und richten Sie die Kamera entlang der Brückenachse zum Südufer. Von dort stehen beide Türme symmetrisch im Bild.'],
      ['Lohnt sich der Blick von beiden Seiten?', 'Ja. Von der Brücke sehen Sie das Doppeltor mit seinen Turmhauben, von der Altstadtseite den engen Übergang in die Steingasse.'],
    ],
    en: [
      ['Where can I photograph both towers together?', 'Walk a short way onto the Old Bridge and point the camera along the bridge towards the south bank. The two towers frame the gate symmetrically from there.'],
      ['What can I see from each side of the gate?', 'From the bridge you see the twin towers and their caps. From the Old Town side you see how the passage narrows into Steingasse.'],
    ],
    zh: [
      ['哪里能把桥门双塔一起拍进去？', '往老桥桥面走一小段，沿桥的中轴线朝南岸取景，两座塔会对称排列在画面里。'],
      ['从桥上看和从老城看有什么不同？', '桥面一侧更容易看清双塔和塔顶，老城一侧则能看到门洞怎样收窄并接上 Steingasse。'],
    ],
  },
  brueckenaffe: {
    de: [
      ['Aus welchem Winkel sind Spiegel und Haltung gut zu sehen?', 'Stellen Sie sich etwas seitlich zur Bronze. So bleiben der Spiegel, das Gesicht und der Körper der Figur im selben Bild erkennbar.'],
      ['Kann ich direkt an der Skulptur mit dem Auto halten?', 'Nutzen Sie ein Parkhaus am Rand der Altstadt und gehen Sie das letzte Stück zu Fuß. Direkt neben der Skulptur ist kein geeigneter Halteplatz.'],
    ],
    en: [
      ['Which angle shows the mirror and the monkey’s pose?', 'Stand slightly to one side. This keeps the mirror, face and shape of the bronze figure visible in the same frame.'],
      ['Can I stop a car beside the sculpture?', 'Use a garage on the edge of the Old Town and walk the last stretch. There is no suitable place to stop beside the sculpture.'],
    ],
    zh: [
      ['从哪个角度能拍清楚镜子和桥猴的姿态？', '站到青铜像斜侧方，镜子、猴脸和身体轮廓更容易同时留在画面里。'],
      ['自驾能在雕塑旁停车吗？', '把车停在老城外围停车库，再步行最后一段。雕塑旁没有合适的临停车位。'],
    ],
  },
  jesuitenkirche: {
    de: [
      ['Wie gehe ich vom Universitätsplatz zur Kirche?', 'Gehen Sie vom Platz durch die angrenzenden Altstadtgassen zur Merianstraße in Richtung Richard-Hauser-Platz.'],
      ['Welche barocken Merkmale fallen bei einem kurzen Rundgang auf?', 'Betrachten Sie die senkrechte Gliederung der Fassade vom Vorplatz. Im Inneren lohnt sich der Blick in die helle, weite Raumachse.'],
    ],
    en: [
      ['How do I walk to the church from University Square?', 'Take the nearby Old Town lanes to Merianstraße and head towards Richard-Hauser-Platz.'],
      ['Which Baroque features should I look for on a short visit?', 'Study the upright divisions of the façade from the square. Inside, follow the long, bright central view through the church.'],
    ],
    zh: [
      ['从大学广场怎么步行到耶稣会教堂？', '从大学广场穿过邻近的老城街巷，到 Merianstraße 后朝 Richard-Hauser-Platz 走。'],
      ['匆匆一看，如何找到巴洛克建筑的特点？', '先在教堂前广场观察立面的垂直分区。入内后，沿中央方向看开阔而明亮的纵深空间。'],
    ],
  },
  studentenkarzer: {
    de: [
      ['Wo bekomme ich eine Zeitkarte?', 'Zeitkarten für den Studentenkarzer erhalten Sie im UniShop der Universität. Planen Sie den Ticketkauf vor dem Gang zum Eingang in der Augustinergasse ein.'],
      ['Worauf sollte ich in den bemalten Zellen achten?', 'Vergleichen Sie die unterschiedlichen Schichten von Schriftzügen und Bildern. Bleiben Sie auf dem Besuchsweg und berühren Sie die historischen Wandflächen nicht.'],
    ],
    en: [
      ['Where do I get a timed ticket?', 'Get a timed ticket for the Student Jail at the university’s UniShop. Allow time to buy it before heading to the Augustinergasse entrance.'],
      ['What should I look for in the painted cells?', 'Compare the layers of writing and pictures. Keep to the visitor route and avoid touching the historic wall surfaces.'],
    ],
    zh: [
      ['分时段门票在哪里买？', '到大学的 UniShop 购买学生禁闭室分时段门票。先取票，再去 Augustinergasse 的入口。'],
      ['牢房里的墙画该怎么看？', '比较不同房间层叠的签名、文字和图案。沿参观动线走，别触摸有历史痕迹的墙面。'],
    ],
  },
} satisfies Record<GuideSlug, Record<GuideLocale, [string, string][]>>;
