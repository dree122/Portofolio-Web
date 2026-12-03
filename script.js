/* ===== EDITABLE CONFIG: fill in real data; empty values are hidden ===== */
var CONFIG = {
  email: "andresinaga557@gmail.com",
  github: "https://github.com/dree122",
  linkedin: "",
  instagram: "https://www.instagram.com/dumbParker",
  cv: "",
  profilePhoto: "assets/profile.jpg",
};
var SKILLS = {
  Frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
  ],
  Backend: ["PHP", "Laravel", "Node.js", "Express.js", "Python"],
  Mobile: ["Flutter", "Dart"],
  Database: ["MySQL", "PostgreSQL"],
  Tools: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
  Interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Engineering",
    "UI/UX",
    "Software Engineering",
  ],
};
var STATUS =
  "Learning"; /* per-skill override: STATUS_MAP["React"]="Familiar" */
var STATUS_MAP = {};
var PROJECTS = [
  {
    n: "MOODRATIO PLANNER",
    c: "Productivity",
    d: "A productivity application that helps users organize tasks based on importance, urgency, motivation, and mood.",
    t: [],
    f: ["Task prioritization", "Mood-aware planning"],
    gh: "",
    demo: "",
    img: "assets/projects/moodratio-planner.jpg",
  },
  {
    n: "PHISHGUARD AI",
    c: "AI / Security",
    d: "An AI-assisted phishing detection system combining machine learning and heuristic analysis to identify potentially malicious URLs.",
    t: ["Machine Learning"],
    f: ["URL analysis", "Heuristic checks"],
    gh: "",
    demo: "",
    img: "assets/projects/phishguard-ai.jpg",
  },
  {
    n: "ONE FLORIST",
    c: "Web",
    d: "A digital platform for a flower board business with product catalogs, ordering systems, delivery management, and customer interactions.",
    t: [],
    f: ["Product catalog", "Ordering", "Delivery management"],
    gh: "",
    demo: "",
    img: "assets/projects/one-florist.jpg",
  },
  {
    n: "MAKARI COFFEE",
    c: "Web",
    d: "A digital coffee platform connecting coffee farmers with consumers through coffee product sales and agricultural supply management.",
    t: [],
    f: ["Product sales", "Supply management"],
    gh: "",
    demo: "",
    img: "assets/projects/makari-coffee.jpg",
  },
  {
    n: "NEUROVISION LAB",
    c: "Image Processing",
    d: "A digital image processing platform featuring thresholding and region growing techniques.",
    t: [],
    f: ["Thresholding", "Region growing"],
    gh: "",
    demo: "",
    img: "assets/projects/neurovision-lab.jpg",
  },
];
var JOURNEY = [
  {
    y: "Now",
    t: "Informatics Student",
    d: "Studying Informatics at Universitas Satya Terra Bhinneka.",
    k: "Academic",
  },
  {
    y: "2025/2026",
    t: "Wakil Ketua Umum, HIMA Informatika / FOIS",
    d: "Leadership, event coordination and student development.",
    k: "Organization",
  },
];
/* gallery: {src:"images/gallery/x.jpg",cap:"Caption",cat:"Campus"}; src empty shows placeholder */
var GALLERY = [
  { src: "assets/gallery/coding.jpg", cap: "Coding session", cat: "Coding" },
  {
    src: "assets/gallery/campus-group.jpg",
    cap: "Group photo at campus",
    cat: "Campus",
  },
  {
    src: "assets/gallery/campus-evening.jpg",
    cap: "Campus evening",
    cat: "Campus",
  },
  {
    src: "assets/gallery/campus-rooftop.jpg",
    cap: "Campus rooftop",
    cat: "Campus",
  },
];
/* ===== END CONFIG ===== */
var $ = function (s) {
  return document.querySelector(s);
};
function el(h) {
  var d = document.createElement("div");
  d.innerHTML = h;
  return d.firstChild;
}
/* links */
var L = $("#links");
[
  ["Email", CONFIG.email && "mailto:" + CONFIG.email],
  ["GitHub", CONFIG.github],
  ["LinkedIn", CONFIG.linkedin],
  ["Instagram", CONFIG.instagram],
].forEach(function (x) {
  if (x[1])
    L.appendChild(
      el(
        '<a class="chip ct" target="_blank" rel="noopener" href="' +
          x[1] +
          '">' +
          x[0] +
          "</a>",
      ),
    );
});
if (!L.children.length)
  L.innerHTML =
    '<small style="color:var(--mute)">Contact links appear here once added in CONFIG.</small>';
if (CONFIG.cv) {
  var b = $("#cvbtn");
  b.href = CONFIG.cv;
  b.hidden = false;
}
if (CONFIG.profilePhoto)
  $("#aboutPhoto").innerHTML =
    '<img src="' + CONFIG.profilePhoto + '" alt="Andre Sinaga">';
$("#cf").onsubmit = function (e) {
  e.preventDefault();
  var f = e.target,
    m = $("#fmsg");
  if (!CONFIG.email) {
    m.textContent = "Contact email isn’t configured yet.";
    return;
  }
  location.href =
    "mailto:" +
    CONFIG.email +
    "?subject=" +
    encodeURIComponent(f.s.value) +
    "&body=" +
    encodeURIComponent(
      f.m.value + "\n\n— " + f.n.value + " (" + f.e.value + ")",
    );
  m.textContent = "Opening your mail app…";
};
/* skills */
var sg = $("#skillGrid");
Object.keys(SKILLS).forEach(function (k) {
  sg.appendChild(
    el(
      '<div class="card rv"><h3>' +
        k +
        '</h3><div class="chips">' +
        SKILLS[k]
          .map(function (s) {
            return (
              '<span class="chip">' +
              s +
              (k == "Interests"
                ? ""
                : "<small>" + (STATUS_MAP[s] || STATUS) + "</small>") +
              "</span>"
            );
          })
          .join("") +
        "</div></div>",
    ),
  );
});
/* projects */
var cats = ["All"].concat(
  PROJECTS.map(function (p) {
    return p.c;
  }).filter(function (v, i, a) {
    return a.indexOf(v) == i;
  }),
);
function filt(box, list, cb) {
  box.innerHTML = "";
  list.forEach(function (c, i) {
    var b = el('<button class="' + (i ? "" : "on") + '">' + c + "</button>");
    b.onclick = function () {
      [].forEach.call(box.children, function (x) {
        x.classList.remove("on");
      });
      b.classList.add("on");
      cb(c);
    };
    box.appendChild(b);
  });
}
function drawP(c) {
  var g = $("#pg");
  g.innerHTML = "";
  PROJECTS.forEach(function (p, i) {
    if (c != "All" && p.c != c) return;
    var d = el(
      '<div class="card tilt" style="cursor:pointer"><div class="thumb">' +
        (p.img ? '<img src="' + p.img + '" alt="">' : p.n.split(" ")[0]) +
        '</div><small style="color:var(--mute)">' +
        p.c +
        "</small><h3>" +
        p.n +
        '</h3><p style="color:var(--mute);font-size:14px">' +
        p.d +
        "</p></div>",
    );
    d.onclick = function () {
      openP(p);
    };
    g.appendChild(d);
  });
  tilt();
}
function openP(p) {
  $("#mdb").innerHTML =
    '<small style="color:var(--mute)">' +
    p.c +
    '</small><h2 style="font-size:32px;margin:4px 0 12px">' +
    p.n +
    "</h2><p>" +
    p.d +
    '</p><h3>Features</h3><div class="chips">' +
    p.f
      .map(function (x) {
        return '<span class="chip">' + x + "</span>";
      })
      .join("") +
    "</div>" +
    (p.t.length
      ? '<h3 style="margin-top:16px">Stack</h3><div class="chips">' +
        p.t
          .map(function (x) {
            return '<span class="chip">' + x + "</span>";
          })
          .join("") +
        "</div>"
      : "") +
    '<div class="btns">' +
    (p.gh
      ? '<a class="btn" target="_blank" rel="noopener" href="' +
        p.gh +
        '">GitHub</a>'
      : "") +
    (p.demo
      ? '<a class="btn" target="_blank" rel="noopener" href="' +
        p.demo +
        '">Live Demo</a>'
      : "") +
    "</div>" +
    (p.gh || p.demo
      ? ""
      : '<small style="color:var(--mute)">GitHub and demo links will appear when added.</small>');
  $("#md").classList.add("open");
}
$("#mdx").onclick = function () {
  $("#md").classList.remove("open");
};
filt($("#pf"), cats, drawP);
drawP("All");
/* tilt */
function tilt() {
  [].forEach.call(document.querySelectorAll(".tilt"), function (c) {
    c.onmousemove = function (e) {
      var r = c.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform =
        "perspective(700px) rotateY(" +
        x * 10 +
        "deg) rotateX(" +
        -y * 10 +
        "deg)";
    };
    c.onmouseleave = function () {
      c.style.transform = "";
    };
  });
}
/* timeline */
$("#tl").innerHTML = JOURNEY.map(function (j) {
  return (
    '<div class="rv"><small>' +
    j.y +
    " · " +
    j.k +
    "</small><h3>" +
    j.t +
    '</h3><p style="color:var(--mute);margin:4px 0">' +
    j.d +
    "</p></div>"
  );
}).join("");
/* gallery + lightbox */
var gc = ["All"].concat(
    GALLERY.map(function (g) {
      return g.cat;
    }).filter(function (v, i, a) {
      return a.indexOf(v) == i;
    }),
  ),
  cur = [],
  li = 0;
function drawG(c) {
  var m = $("#gm");
  m.innerHTML = "";
  cur = GALLERY.filter(function (g) {
    return c == "All" || g.cat == c;
  });
  cur.forEach(function (g, i) {
    var f = el(
      "<figure>" +
        (g.src
          ? '<img loading="lazy" src="' + g.src + '" alt="' + g.cap + '">'
          : '<div class="ph" style="height:' +
            (140 + (i % 3) * 50) +
            'px">' +
            g.cap +
            "</div>") +
        "</figure>",
    );
    f.onclick = function () {
      li = i;
      showL();
    };
    m.appendChild(f);
  });
}
function showL() {
  var g = cur[li];
  $("#lbi").style.display = g.src ? "" : "none";
  $("#lbi").src = g.src || "";
  $("#lbc").textContent = g.cap;
  $("#lb").classList.add("open");
}
$("#lbx").onclick = function () {
  $("#lb").classList.remove("open");
};
$("#lbn").onclick = function () {
  li = (li + 1) % cur.length;
  showL();
};
$("#lbp").onclick = function () {
  li = (li - 1 + cur.length) % cur.length;
  showL();
};
addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    $("#lb").classList.remove("open");
    $("#md").classList.remove("open");
  }
  if ($("#lb").classList.contains("open")) {
    if (e.key == "ArrowRight") $("#lbn").click();
    if (e.key == "ArrowLeft") $("#lbp").click();
  }
});
filt($("#gf"), gc, drawG);
drawG("All");
/* nav */
$("#burger").onclick = function () {
  $("#menu").classList.toggle("open");
};
$("#menu").onclick = function (e) {
  if (e.target.tagName == "A") $("#menu").classList.remove("open");
};
var links = [].slice.call(document.querySelectorAll("#menu a"));
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting)
        links.forEach(function (a) {
          a.classList.toggle("on", a.getAttribute("href") == "#" + e.target.id);
        });
    });
  },
  { threshold: 0.5 },
);
[].forEach.call(document.querySelectorAll("section"), function (s) {
  io.observe(s);
});
var ro = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.15 },
);
[].forEach.call(document.querySelectorAll(".rv"), function (r) {
  ro.observe(r);
});
/* ===== LIVELY TEXT ===== */
(function () {
  function split(el, delay) {
    var txt = el.textContent;
    el.textContent = "";
    var i = 0;
    txt.split(" ").forEach(function (w, wi) {
      if (wi) el.appendChild(document.createTextNode(" "));
      var ws = document.createElement("span");
      ws.className = "w";
      w.split("").forEach(function (c) {
        var s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        s.style.animationDelay = delay + i * 0.05 + "s," + i * 0.12 + "s";
        i++;
        ws.appendChild(s);
      });
      el.appendChild(ws);
    });
  }
  split($("h1"), 0.3);
  $("h1").classList.add("live");
  var hs = [].slice.call(document.querySelectorAll("h2"));
  hs.forEach(function (h) {
    split(h, 0);
  });
  var o = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) e.target.classList.add("live");
      });
    },
    { threshold: 0.4 },
  );
  hs.forEach(function (h) {
    o.observe(h);
  });
  var roles = [
    "Software Engineering",
    "Web Development",
    "Mobile Development",
    "Artificial Intelligence",
    "UI/UX Design",
  ](function tick() {
    var w = roles[ri];
    ci += del ? -1 : 1;
    tw.textContent = w.slice(0, ci);
    var d = del ? 35 : 80;
    if (!del && ci == w.length) {
      del = true;
      d = 1400;
    } else if (del && ci == 0) {
      del = false;
      ri = (ri + 1) % roles.length;
      d = 300;
    }
    setTimeout(tick, d);
  })();
})();
