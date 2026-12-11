const postForm = document.getElementById("post-form");
const postText = document.getElementById("post-text");
const postImage = document.getElementById("post-image");
const selectedImageCount = document.getElementById("selected-image-count");
const postError = document.getElementById("post-error");
const postFeed = document.getElementById("post-feed");
const feedView = document.getElementById("feed-view");
const profileView = document.getElementById("profile-view");
const backToFeedButton = document.getElementById("back-to-feed");
const profilePicture = document.getElementById("profile-picture");
const profileUsername = document.getElementById("profile-username");
const profileBio = document.getElementById("profile-bio");
const profilePostCount = document.getElementById("profile-post-count");
const profilePostFeed = document.getElementById("profile-post-feed");
const refreshFeedButton = document.getElementById("refresh-feed");
const restartFeedButton = document.getElementById("restart-feed");
const feedStatus = document.getElementById("feed-status");

if (!(postForm instanceof HTMLFormElement)) {
  throw new Error("Could not find the post form.");
}

if (!(postText instanceof HTMLTextAreaElement)) {
  throw new Error("Could not find the post text area.");
}

if (!(postImage instanceof HTMLInputElement) || postImage.type !== "file") {
  throw new Error("Could not find the post image picker.");
}

if (!(selectedImageCount instanceof HTMLElement)) {
  throw new Error("Could not find the selected image count.");
}

if (!(postError instanceof HTMLElement)) {
  throw new Error("Could not find the post error message.");
}

if (!(postFeed instanceof HTMLElement)) {
  throw new Error("Could not find the post feed.");
}

if (
  !(feedView instanceof HTMLElement) ||
  !(profileView instanceof HTMLElement) ||
  !(backToFeedButton instanceof HTMLButtonElement) ||
  !(profilePicture instanceof HTMLImageElement) ||
  !(profileUsername instanceof HTMLElement) ||
  !(profileBio instanceof HTMLElement) ||
  !(profilePostCount instanceof HTMLElement) ||
  !(profilePostFeed instanceof HTMLElement) ||
  !(refreshFeedButton instanceof HTMLButtonElement) ||
  !(restartFeedButton instanceof HTMLButtonElement) ||
  !(feedStatus instanceof HTMLElement)
) {
  throw new Error("Could not find the profile page elements.");
}

const anonymousAvatar = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="#6b7280"/><circle cx="48" cy="34" r="18" fill="#d1d5db"/><path d="M12 96c2-22 16-34 36-34s34 12 36 34" fill="#d1d5db"/></svg>'
)}`;

const currentUser = {
  id: "you",
  username: "You",
  avatarUrl: anonymousAvatar,
  bio: "Sharing little moments from my everyday life."
};

const fakeUsers = [
  {
    id: "maya-trails",
    username: "maya.trails",
    avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Weekend hiker, always taking the scenic route."
  },
  {
    id: "river-and-rock",
    username: "river.and.rock",
    avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Usually by the water, rod in hand."
  },
  {
    id: "sophie-outdoors",
    username: "sophie.outdoors",
    avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    bio: "Chasing sunsets and little adventures."
  },
  {
    id: "alex-wanders",
    username: "alex.wanders",
    avatarUrl: "https://randomuser.me/api/portraits/men/75.jpg",
    bio: "Taking the long way whenever I can."
  },
  {
    id: "jordan-frames",
    username: "jordan.frames",
    avatarUrl: "https://randomuser.me/api/portraits/women/12.jpg",
    bio: "Collecting good times with good people."
  },
  {
    id: "casey-roams",
    username: "casey.roams",
    avatarUrl: "https://randomuser.me/api/portraits/men/18.jpg",
    bio: "Campfires, clear skies, and quiet mornings."
  }
];

const commentUsers = [
  { username: "nina.cooks", avatarUrl: "https://randomuser.me/api/portraits/women/22.jpg" },
  { username: "leo.on.the.go", avatarUrl: "https://randomuser.me/api/portraits/men/54.jpg" },
  { username: "amari.sketches", avatarUrl: "https://randomuser.me/api/portraits/women/31.jpg" },
  { username: "taylor.bakes", avatarUrl: "https://randomuser.me/api/portraits/men/57.jpg" },
  { username: "devon.daytrip", avatarUrl: "https://randomuser.me/api/portraits/women/79.jpg" },
  { username: "mika.lee", avatarUrl: "https://randomuser.me/api/portraits/men/41.jpg" }
];

const demoPosts = [
  {
    message: "Finally made it to the ridge.",
    authorId: "maya-trails",
    comments: [
      "That climb was worth it for this view!",
      "How long was the hike up?",
      "I would have needed a few snack breaks on that climb.",
      "The ridge looks incredible. Was the trail difficult?"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80",
        alt: "Hikers following a mountain trail"
      },
      {
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
        alt: "Mountain peaks at the end of the hike"
      }
    ]
  },
  {
    message: "Camped under a sky full of stars.",
    authorId: "casey-roams",
    comments: [
      "Nothing beats a night under the stars.",
      "That campsite looks so peaceful.",
      "Did you stay warm out there?",
      "This is making me want to plan a camping trip."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1200&q=80",
        alt: "A tent glowing at a quiet campsite"
      },
      {
        url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
        alt: "A tent set up outdoors for the night"
      }
    ]
  },
  {
    message: "Taking the slow road through the countryside.",
    authorId: "alex-wanders",
    comments: [
      "This road looks made for a slow drive.",
      "Where does this scenic route lead?",
      "I'd pull over every five minutes for photos.",
      "Road trips are better without a strict schedule."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        alt: "Open countryside seen during a road trip"
      }
    ]
  },
  {
    message: "A quiet trail through the trees.",
    authorId: "maya-trails",
    comments: [
      "I'd love to take a walk under those trees.",
      "The forest light looks so calming.",
      "This trail seems like a nice quiet escape.",
      "Are there more paths like this nearby?"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
        alt: "Sunlight coming through a green forest"
      }
    ]
  },
  {
    message: "A peaceful weekend by the water.",
    authorId: "river-and-rock",
    comments: [
      "A quiet lake weekend sounds perfect.",
      "Did you get out on the water?",
      "I could sit by a lake all afternoon.",
      "That reflection is so clear!"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
        alt: "A calm lake surrounded by green hills"
      },
      {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        alt: "A lake reflecting the mountains nearby"
      }
    ]
  },
  {
    message: "Stayed by the coast until the sun went down.",
    authorId: "sophie-outdoors",
    comments: [
      "The sunset over the coast is beautiful.",
      "Perfect spot to watch the sun go down.",
      "The colors over the water are unreal.",
      "Was it a clear evening the whole time?"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1200&q=80",
        alt: "Sunset colors over the coast"
      }
    ]
  },
  {
    message: "A peaceful afternoon fishing by the water.",
    authorId: "river-and-rock",
    comments: [
      "Looks like a relaxing day to cast a line.",
      "Did you catch anything?",
      "Early mornings by the water are the best.",
      "What were they biting on?"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
        alt: "A quiet day out on the water"
      }
    ]
  },
  {
    message: "Celebrating a great night with friends!",
    authorId: "jordan-frames",
    comments: [
      "Looks like such a fun night with friends!",
      "The decorations are great.",
      "Who picked the playlist?",
      "That looks like a night everyone will remember."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
        alt: "A colorful party celebration"
      },
      {
        url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
        alt: "Friends enjoying a party together"
      }
    ]
  }
];

const extraDemoPosts = [
  {
    message: "A sunrise worth the early alarm.",
    authorId: "sophie-outdoors",
    comments: [
      "The early start really paid off.",
      "Were you up before dawn?",
      "I would happily trade sleep for this view.",
      "The sky looks so calm."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=80",
        alt: "Sunrise over a quiet landscape"
      }
    ]
  },
  {
    message: "Found a waterfall tucked along the trail.",
    authorId: "maya-trails",
    comments: [
      "The sound of that water must be amazing.",
      "How far was the walk to the falls?",
      "What a lovely place to take a break.",
      "I would bring a camera and stay all day."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
        alt: "Water flowing through a forest"
      },
      {
        url: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=80",
        alt: "A waterfall surrounded by green trees"
      }
    ]
  },
  {
    message: "Coffee tastes better outside.",
    authorId: "casey-roams",
    comments: [
      "That is the best kind of morning.",
      "Did you make coffee at the campsite?",
      "Fresh air makes everything taste better.",
      "Now I want to plan a camping weekend."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
        alt: "A cozy cabin surrounded by trees"
      }
    ]
  },
  {
    message: "Listening to the waves roll in.",
    authorId: "sophie-outdoors",
    comments: [
      "I could listen to that all afternoon.",
      "Was the water cold?",
      "The coastline looks beautiful.",
      "A beach day is always a good idea."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
        alt: "Ocean waves reaching the shore"
      },
      {
        url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
        alt: "Waves breaking along a beach"
      }
    ]
  },
  {
    message: "Took the long way to this overlook.",
    authorId: "alex-wanders",
    comments: [
      "That detour was definitely worth it.",
      "Is there a parking lot near the overlook?",
      "I love finding a view without a crowd.",
      "The mountains look endless from up there."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=80",
        alt: "A wide mountain landscape"
      },
      {
        url: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80",
        alt: "Mountain peaks beneath a clear sky"
      }
    ]
  },
  {
    message: "A backyard celebration with my favorite people.",
    authorId: "jordan-frames",
    comments: [
      "This looks like such a warm get-together.",
      "Was it a birthday party?",
      "Good food and good company is hard to beat.",
      "I love the lights in the background."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
        alt: "A table set for a celebration"
      }
    ]
  },
  {
    message: "Took a quiet walk beneath the evergreens.",
    authorId: "maya-trails",
    comments: [
      "This looks like such a peaceful trail.",
      "Did you see any wildlife?",
      "A walk like this clears my head.",
      "The light through the trees is lovely."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
        alt: "Tall evergreen trees in a forest"
      }
    ]
  },
  {
    message: "One last look at the stars before heading home.",
    authorId: "casey-roams",
    comments: [
      "I would have a hard time packing up.",
      "Did you use a telescope?",
      "The night sky is incredible out there.",
      "That is a perfect end to a camping trip."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
        alt: "Stars above a mountain at night"
      }
    ]
  },
  {
    message: "Spent the afternoon casting from the old pier.",
    authorId: "river-and-rock",
    comments: [
      "A quiet pier is my favorite fishing spot.",
      "Did you have the place to yourself?",
      "I would stay until the sun went down.",
      "Looks like a relaxing afternoon."
    ],
    images: [
      {
        url: "https://loremflickr.com/1200/900/fishing?lock=91",
        alt: "A fishing spot beside the water"
      }
    ]
  },
  {
    message: "Packed a picnic and found a patch of wildflowers.",
    authorId: "sophie-outdoors",
    comments: [
      "That is such a sweet way to spend the day.",
      "Did you bring anything homemade?",
      "A picnic with this view sounds perfect.",
      "The flowers make this feel like a painting."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
        alt: "Wildflowers blooming in a sunny field"
      }
    ]
  },
  {
    message: "A quiet lake morning before everyone else arrived.",
    authorId: "alex-wanders",
    comments: [
      "Early mornings by the lake are the best.",
      "Was the water calm enough for a paddle?",
      "This looks like a lovely place to sit and think.",
      "I would bring a thermos and stay awhile."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        alt: "A tranquil scene among tall trees"
      }
    ]
  },
  {
    message: "Caught up with friends around the campfire.",
    authorId: "casey-roams",
    comments: [
      "Campfire conversations are the best.",
      "What did you make for dinner?",
      "This looks like a perfect night outdoors.",
      "I can almost smell the toasted marshmallows."
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80",
        alt: "A cozy outdoor camping scene"
      }
    ]
  }
];

const allDemoPosts = [...demoPosts, ...extraDemoPosts].map((post, index) => ({
  ...post,
  id: `demo-post-${index}`
}));

const usedCommentTexts = new Set();
const livePosts = [];
const liveComments = [];
const usedDemoPostIds = new Set();
let activeProfile = null;
let refreshClickCount = 0;
let generatedPostCount = 0;

function normalizeCommentText(text) {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

function updateReplyThreadLine(replyList) {
  const replies = Array.from(replyList.children).filter((child) =>
    child.classList.contains("reply-item")
  );
  if (replies.length === 0) {
    return;
  }

  let threadLine = Array.from(replyList.children).find((child) =>
    child.classList.contains("reply-thread-line")
  );
  if (!threadLine) {
    threadLine = document.createElement("span");
    threadLine.className = "reply-thread-line";
    threadLine.setAttribute("aria-hidden", "true");
    replyList.insertBefore(threadLine, replyList.firstChild);
  }

  const parentRow = replyList.previousElementSibling;
  const parentAvatar = parentRow && parentRow.querySelector("img");
  const lastReplyBody = replies[replies.length - 1].querySelector(".reply-body");
  if (!parentAvatar || !lastReplyBody) {
    return;
  }

  const listTop = replyList.getBoundingClientRect().top;
  const parentAvatarRect = parentAvatar.getBoundingClientRect();
  const lastReplyBodyRect = lastReplyBody.getBoundingClientRect();
  const start = parentAvatarRect.bottom - listTop;
  const end = lastReplyBodyRect.top + lastReplyBodyRect.height / 2 - listTop;

  threadLine.style.top = `${start}px`;
  threadLine.style.height = `${Math.max(0, end - start)}px`;
}

function updateAllReplyThreadLines() {
  document.querySelectorAll(".reply-list").forEach(updateReplyThreadLine);
}

window.addEventListener("resize", updateAllReplyThreadLines);

const posterReplies = new Map([
  ["How long was the hike up?", "It took about two hours, but the views made it worth it!"],
  ["Where does this scenic route lead?", "It winds through a few small towns before reaching the lake."],
  ["Did you stay warm out there?", "A little chilly after dark, but the sleeping bags kept us cozy."],
  ["Are there more paths like this nearby?", "Yes, there are a couple of shorter loops just past this trail."],
  ["Did you get out on the water?", "We rented a little boat and spent most of the afternoon out there."],
  ["Was it a clear evening the whole time?", "It stayed clear until the sun went down."],
  ["Did you catch anything?", "A couple of small ones, and we let them go afterward."],
  ["What were they biting on?", "They were going for simple nightcrawlers that afternoon."],
  ["Who picked the playlist?", "Jordan made it, and somehow everyone knew all the songs."],
  ["Were you up before dawn?", "We got there just before the sun came up."],
  ["How far was the walk to the falls?", "It was about a mile along a shaded trail."],
  ["Did you make coffee at the campsite?", "Yes, we brought a little camp stove and made some right there."],
  ["Was the water cold?", "A bit chilly, but it felt great after walking on the beach."],
  ["Is there a parking lot near the overlook?", "There is a small pull-off about a ten-minute walk away."],
  ["Was it a birthday party?", "It was! We kept it simple with dinner and a few close friends."],
  ["Did you see any wildlife?", "We spotted a few birds and a deer near the trail."],
  ["Did you use a telescope?", "Just binoculars this time, but the sky was clear enough to see so much."]
]);

function createRandomComments(postComments, postLikes, postAuthor) {
  const numberOfComments = Math.min(Math.floor(postLikes / 3), postComments.length);
  const shuffledCommentUsers = shufflePosts(commentUsers);
  const unusedTexts = postComments.filter(
    (text) => !usedCommentTexts.has(normalizeCommentText(text))
  );
  const comments = [];

  for (const user of shuffledCommentUsers.slice(0, numberOfComments)) {
    if (unusedTexts.length === 0) {
      break;
    }

    const textIndex = Math.floor(Math.random() * unusedTexts.length);
    const [text] = unusedTexts.splice(textIndex, 1);
    usedCommentTexts.add(normalizeCommentText(text));
    const posterReply = posterReplies.get(text);
    comments.push({
      user,
      text,
      replies: posterReply ? [{ user: postAuthor, text: posterReply }] : []
    });
  }

  return comments;
}

function removeLiveComments(commentList) {
  for (let index = liveComments.length - 1; index >= 0; index -= 1) {
    if (commentList.contains(liveComments[index].element)) {
      liveComments.splice(index, 1);
    }
  }
}

function removeLivePost(postCard) {
  const postIndex = livePosts.findIndex((post) => post.element === postCard);

  if (postIndex !== -1) {
    livePosts.splice(postIndex, 1);
  }
}

function updateEmptyState() {
  const hasPosts = postFeed.querySelector(".post-card");
  const emptyMessage = postFeed.querySelector(".empty-feed-message");

  if (!hasPosts && !emptyMessage) {
    const message = document.createElement("p");
    message.className = "empty-feed-message";
    message.textContent = "No posts yet. Be the first to share something!";
    postFeed.appendChild(message);
  } else if (hasPosts && emptyMessage) {
    emptyMessage.remove();
  }
}

function openProfile(user) {
  activeProfile = user;
  profilePicture.src = user.avatarUrl;
  profilePicture.alt = `Profile picture for ${user.username}`;
  profileUsername.textContent = user.username;
  profileBio.textContent = user.bio;

  const userPosts = livePosts.filter((post) => post.user.id === user.id);
  profilePostCount.textContent = `${userPosts.length} ${userPosts.length === 1 ? "post" : "posts"}`;
  profilePostFeed.replaceChildren();

  for (const post of userPosts) {
    profilePostFeed.appendChild(post.element);
  }

  feedView.hidden = true;
  profileView.hidden = false;
  backToFeedButton.hidden = false;
  updateAllReplyThreadLines();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToFeed() {
  activeProfile = null;
  profilePostFeed.replaceChildren();

  for (const post of livePosts) {
    postFeed.appendChild(post.element);
  }

  profileView.hidden = true;
  feedView.hidden = false;
  backToFeedButton.hidden = true;
  updateAllReplyThreadLines();
  updateEmptyState();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

backToFeedButton.addEventListener("click", returnToFeed);

function createPostImage(image) {
  const imageElement = document.createElement("img");
  imageElement.className = "post-image";
  imageElement.src = image.url;
  imageElement.alt = image.alt;
  imageElement.loading = "lazy";
  return imageElement;
}

function createPostCard(post) {
  const {
    message,
    images,
    user,
    initialLikes,
    initialComments = [],
    isOwnPost,
    revokeImageUrls
  } = post;
  const postCard = document.createElement("article");
  postCard.className = "post-card";
  const postContent = document.createElement("div");
  postContent.className = "post-content";
  let postMessage = message;

  function renderPostMessage() {
    postContent.replaceChildren();

    if (postMessage) {
      const postParagraph = document.createElement("p");
      postParagraph.textContent = postMessage;
      postContent.appendChild(postParagraph);
    }
  }

  renderPostMessage();

  const userHeader = document.createElement("div");
  userHeader.className = "post-user";

  const avatar = document.createElement("img");
  avatar.className = "profile-picture";
  avatar.src = user.avatarUrl;
  avatar.alt = `Profile picture for ${user.username}`;
  avatar.loading = "lazy";

  const username = document.createElement("span");
  username.className = "username";
  username.textContent = user.username;

  const profileLink = document.createElement("button");
  profileLink.type = "button";
  profileLink.className = "post-author-link";
  profileLink.setAttribute("aria-label", `View profile for ${user.username}`);
  profileLink.appendChild(avatar);
  profileLink.appendChild(username);
  profileLink.addEventListener("click", () => openProfile(user));

  userHeader.appendChild(profileLink);

  if (isOwnPost) {
    const options = document.createElement("div");
    options.className = "post-options";

    const optionsButton = document.createElement("button");
    optionsButton.type = "button";
    optionsButton.className = "post-options-button";
    optionsButton.textContent = "⋮";
    optionsButton.setAttribute("aria-label", "Post options");
    optionsButton.setAttribute("aria-haspopup", "menu");
    optionsButton.setAttribute("aria-expanded", "false");

    const menu = document.createElement("div");
    menu.className = "post-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;

    function closeMenu() {
      menu.hidden = true;
      optionsButton.setAttribute("aria-expanded", "false");
    }

    optionsButton.addEventListener("click", () => {
      menu.hidden = !menu.hidden;
      optionsButton.setAttribute("aria-expanded", String(!menu.hidden));
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "post-menu-item";
    editButton.textContent = "Edit";
    editButton.setAttribute("role", "menuitem");
    editButton.addEventListener("click", () => {
      closeMenu();

      const editor = document.createElement("textarea");
      editor.className = "edit-post-input";
      editor.value = postMessage;
      editor.setAttribute("aria-label", "Edit post text");

      const editError = document.createElement("p");
      editError.className = "edit-post-error";

      const editActions = document.createElement("div");
      editActions.className = "edit-post-actions";

      const cancelButton = document.createElement("button");
      cancelButton.type = "button";
      cancelButton.textContent = "Cancel";
      cancelButton.addEventListener("click", renderPostMessage);

      const saveButton = document.createElement("button");
      saveButton.type = "button";
      saveButton.textContent = "Save";
      saveButton.addEventListener("click", () => {
        const updatedMessage = editor.value.trim();

        if (updatedMessage === "" && images.length === 0) {
          editError.textContent = "Add text or an image before saving.";
          editor.focus();
          return;
        }

        postMessage = updatedMessage;
        renderPostMessage();
      });

      editActions.appendChild(cancelButton);
      editActions.appendChild(saveButton);
      postContent.replaceChildren(editor, editError, editActions);
      editor.focus();
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "post-menu-item delete-menu-item";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("role", "menuitem");
    deleteButton.addEventListener("click", () => {
      if (revokeImageUrls) {
        images.forEach((image) => URL.revokeObjectURL(image.url));
      }
      removeLiveComments(commentList);
      removeLivePost(postCard);
      postCard.remove();
      if (activeProfile && activeProfile.id === user.id) {
        const remainingPosts = livePosts.filter((post) => post.user.id === user.id).length;
        profilePostCount.textContent = `${remainingPosts} ${remainingPosts === 1 ? "post" : "posts"}`;
      }
      updateEmptyState();
    });

    menu.appendChild(editButton);
    menu.appendChild(deleteButton);
    options.appendChild(optionsButton);
    options.appendChild(menu);
    userHeader.appendChild(options);
  }

  postCard.appendChild(userHeader);
  postCard.appendChild(postContent);

  if (images.length === 1) {
    postCard.appendChild(createPostImage(images[0]));
  } else if (images.length > 1) {
    let activeImageIndex = 0;
    const gallery = document.createElement("div");
    gallery.className = "photo-gallery";
    gallery.setAttribute("role", "group");
    gallery.setAttribute("aria-label", "Post photos");

    const galleryImage = createPostImage(images[activeImageIndex]);
    gallery.appendChild(galleryImage);

    const previousButton = document.createElement("button");
    previousButton.type = "button";
    previousButton.className = "gallery-arrow previous-photo";
    previousButton.textContent = "‹";
    previousButton.setAttribute("aria-label", "Previous photo");
    previousButton.addEventListener("click", () => {
      activeImageIndex = (activeImageIndex - 1 + images.length) % images.length;
      galleryImage.src = images[activeImageIndex].url;
      galleryImage.alt = images[activeImageIndex].alt;
    });

    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "gallery-arrow next-photo";
    nextButton.textContent = "›";
    nextButton.setAttribute("aria-label", "Next photo");
    nextButton.addEventListener("click", () => {
      activeImageIndex = (activeImageIndex + 1) % images.length;
      galleryImage.src = images[activeImageIndex].url;
      galleryImage.alt = images[activeImageIndex].alt;
    });

    gallery.appendChild(previousButton);
    gallery.appendChild(nextButton);
    postCard.appendChild(gallery);
  }

  let isLiked = false;
  let likeCount = initialLikes;

  const postActions = document.createElement("div");
  postActions.className = "post-actions";

  const likeButton = document.createElement("button");
  likeButton.type = "button";
  likeButton.className = "like-button";
  likeButton.textContent = "♡";
  likeButton.setAttribute("aria-label", "Like this post");
  likeButton.setAttribute("aria-pressed", "false");

  const likeCountLabel = document.createElement("span");
  likeCountLabel.className = "like-count";
  likeCountLabel.setAttribute("aria-live", "polite");

  function updateLikeCount() {
    likeCountLabel.textContent = `${likeCount} ${likeCount === 1 ? "like" : "likes"}`;
  }

  function addLikes(amount) {
    likeCount += amount;
    updateLikeCount();
  }

  updateLikeCount();

  likeButton.addEventListener("click", () => {
    isLiked = !isLiked;
    addLikes(isLiked ? 1 : -1);
    likeButton.textContent = isLiked ? "♥" : "♡";
    likeButton.setAttribute("aria-label", isLiked ? "Unlike this post" : "Like this post");
    likeButton.setAttribute("aria-pressed", String(isLiked));
  });

  postActions.appendChild(likeButton);
  postActions.appendChild(likeCountLabel);
  postCard.appendChild(postActions);

  const commentList = document.createElement("ul");
  commentList.className = "comment-list";
  commentList.setAttribute("aria-label", "Comments");

  function createCommentLikeControl(username, initialLikes) {
    let likeCount = initialLikes;
    let isLiked = false;
    const likeControl = document.createElement("div");
    likeControl.className = "comment-like-control";

    const likeButton = document.createElement("button");
    likeButton.type = "button";
    likeButton.className = "comment-like-button";
    likeButton.textContent = "♡";

    const likeCountLabel = document.createElement("span");
    likeCountLabel.className = "comment-like-count";
    likeCountLabel.setAttribute("aria-live", "polite");

    function updateLikeCount() {
      likeCountLabel.textContent = String(likeCount);
    }

    function updateLikeButton() {
      likeButton.textContent = isLiked ? "♥" : "♡";
      likeButton.setAttribute(
        "aria-label",
        `${isLiked ? "Unlike" : "Like"} comment by ${username}`
      );
      likeButton.setAttribute("aria-pressed", String(isLiked));
    }

    function addLikes(amount) {
      likeCount = Math.max(0, likeCount + amount);
      if (likeCount === 0) {
        isLiked = false;
      }
      updateLikeCount();
      updateLikeButton();
    }

    likeButton.addEventListener("click", () => {
      isLiked = !isLiked;
      addLikes(isLiked ? 1 : -1);
    });

    updateLikeCount();
    updateLikeButton();
    likeControl.appendChild(likeButton);
    likeControl.appendChild(likeCountLabel);
    return { element: likeControl, addLikes };
  }

  function addReplyControls(buttonContainer, parentItem, author, replyList) {
    const replyButton = document.createElement("button");
    replyButton.type = "button";
    replyButton.className = "comment-reply-button";
    replyButton.textContent = "Reply";
    replyButton.setAttribute("aria-expanded", "false");

    const replyForm = document.createElement("form");
    replyForm.className = "reply-form";
    replyForm.hidden = true;

    const replyInput = document.createElement("input");
    replyInput.type = "text";
    replyInput.placeholder = "Write a reply...";
    replyInput.setAttribute("aria-label", `Reply to ${author.username}`);

    const replySubmitButton = document.createElement("button");
    replySubmitButton.type = "submit";
    replySubmitButton.textContent = "Reply";

    const replyError = document.createElement("p");
    replyError.className = "comment-error";
    replyError.setAttribute("role", "alert");
    replyError.hidden = true;

    replyButton.addEventListener("click", () => {
      replyForm.hidden = !replyForm.hidden;
      replyButton.setAttribute("aria-expanded", String(!replyForm.hidden));
      if (!replyForm.hidden) {
        replyInput.focus();
      }
    });

    replyForm.appendChild(replyInput);
    replyForm.appendChild(replySubmitButton);
    replyForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const reply = replyInput.value.trim();
      if (reply === "") {
        replyInput.focus();
        return;
      }

      if (usedCommentTexts.has(normalizeCommentText(reply))) {
        replyError.textContent = "That text has already been posted. Try something different.";
        replyError.hidden = false;
        replyInput.focus();
        return;
      }

      appendReply(replyList, currentUser, reply);
      replyInput.value = "";
      replyError.textContent = "";
      replyError.hidden = true;
      replyForm.hidden = true;
      replyButton.setAttribute("aria-expanded", "false");
    });

    replyInput.addEventListener("input", () => {
      replyError.textContent = "";
      replyError.hidden = true;
    });

    buttonContainer.appendChild(replyButton);
    parentItem.appendChild(replyError);
    parentItem.appendChild(replyForm);
  }

  function appendReply(replyList, replyAuthor, replyText) {
    usedCommentTexts.add(normalizeCommentText(replyText));

    const replyItem = document.createElement("li");
    replyItem.className = "reply-item";

    const replyRow = document.createElement("div");
    replyRow.className = "reply-row";

    const replyAvatar = document.createElement("img");
    replyAvatar.className = "reply-avatar";
    replyAvatar.src = replyAuthor.avatarUrl;
    replyAvatar.alt = "";
    replyAvatar.loading = "lazy";

    const replyBody = document.createElement("div");
    replyBody.className = "reply-body";

    const replyAuthorName = document.createElement("strong");
    replyAuthorName.className = "comment-author";
    replyAuthorName.textContent = replyAuthor.username;

    const replyContent = document.createElement("span");
    replyContent.className = "comment-text";
    replyContent.textContent = replyText;
    const replyLikeControl = createCommentLikeControl(replyAuthor.username, 0);
    const nestedReplyList = document.createElement("ul");
    nestedReplyList.className = "reply-list";

    replyBody.appendChild(replyAuthorName);
    replyBody.appendChild(replyContent);
    replyRow.appendChild(replyAvatar);
    replyRow.appendChild(replyBody);
    replyRow.appendChild(replyLikeControl.element);
    replyItem.appendChild(replyRow);
    replyItem.appendChild(nestedReplyList);
    addReplyControls(replyBody, replyItem, replyAuthor, nestedReplyList);
    replyList.appendChild(replyItem);
    updateReplyThreadLine(replyList);
    liveComments.push({ element: replyItem, addLikes: replyLikeControl.addLikes });
  }

  function appendComment(
    author,
    text,
    initialLikes = Math.floor(Math.random() * 11),
    initialReplies = []
  ) {
    usedCommentTexts.add(normalizeCommentText(text));

    const commentItem = document.createElement("li");
    commentItem.className = "comment-item";
    const commentRow = document.createElement("div");
    commentRow.className = "comment-row";

    const commentAvatar = document.createElement("img");
    commentAvatar.className = "comment-avatar";
    commentAvatar.src = author.avatarUrl;
    commentAvatar.alt = "";
    commentAvatar.loading = "lazy";

    const commentBody = document.createElement("div");
    commentBody.className = "comment-body";

    const commentAuthor = document.createElement("strong");
    commentAuthor.className = "comment-author";
    commentAuthor.textContent = author.username;

    const commentText = document.createElement("span");
    commentText.className = "comment-text";
    commentText.textContent = text;

    commentBody.appendChild(commentAuthor);
    commentBody.appendChild(commentText);

    const replyList = document.createElement("ul");
    replyList.className = "reply-list";

    const commentLikeControl = createCommentLikeControl(author.username, initialLikes);
    commentRow.appendChild(commentAvatar);
    commentRow.appendChild(commentBody);
    commentRow.appendChild(commentLikeControl.element);
    commentItem.appendChild(commentRow);
    commentItem.appendChild(replyList);
    addReplyControls(commentBody, commentItem, author, replyList);
    commentList.appendChild(commentItem);
    liveComments.push({ element: commentItem, addLikes: commentLikeControl.addLikes });
    initialReplies.forEach((reply) => appendReply(replyList, reply.user, reply.text));
  }

  initialComments.forEach((comment) =>
    appendComment(comment.user, comment.text, undefined, comment.replies)
  );

  const commentError = document.createElement("p");
  commentError.className = "comment-error";
  commentError.setAttribute("role", "alert");
  commentError.hidden = true;

  const commentForm = document.createElement("form");
  commentForm.className = "comment-form";

  const commentInput = document.createElement("input");
  commentInput.type = "text";
  commentInput.placeholder = "Write a comment...";
  commentInput.setAttribute("aria-label", "Write a comment");

  const commentButton = document.createElement("button");
  commentButton.type = "submit";
  commentButton.textContent = "Add comment";

  commentForm.appendChild(commentInput);
  commentForm.appendChild(commentButton);
  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const comment = commentInput.value.trim();

    if (comment === "") {
      commentInput.focus();
      return;
    }

    if (usedCommentTexts.has(normalizeCommentText(comment))) {
      commentError.textContent = "That comment has already been posted. Try a different one.";
      commentError.hidden = false;
      commentInput.focus();
      return;
    }

    appendComment(currentUser, comment, 0);
    commentError.textContent = "";
    commentError.hidden = true;
    commentInput.value = "";
  });

  commentInput.addEventListener("input", () => {
    commentError.textContent = "";
    commentError.hidden = true;
  });

  postCard.appendChild(commentList);
  postCard.appendChild(commentError);
  postCard.appendChild(commentForm);

  return {
    element: postCard,
    addLikes,
    user,
    id: post.id || null,
    cleanup() {
      if (revokeImageUrls) {
        images.forEach((image) => URL.revokeObjectURL(image.url));
      }
    }
  };
}

function shufflePosts(posts) {
  const shuffledPosts = [...posts];

  for (let index = shuffledPosts.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledPosts[index], shuffledPosts[randomIndex]] = [
      shuffledPosts[randomIndex],
      shuffledPosts[index]
    ];
  }

  return shuffledPosts;
}

function addDemoPost(post, prepend = false, minimumLikes = 0) {
  const user = fakeUsers.find((fakeUser) => fakeUser.id === post.authorId);
  if (!user) {
    throw new Error(`Could not find the demo author "${post.authorId}".`);
  }
  const initialLikes = minimumLikes > 0
    ? minimumLikes + Math.floor(Math.random() * (11 - minimumLikes))
    : Math.floor(Math.random() * 11);

  const livePost = createPostCard({
    ...post,
    user,
    initialLikes,
    initialComments: createRandomComments(post.comments, initialLikes, user),
    isOwnPost: false,
    revokeImageUrls: false
  });
  if (prepend) {
    livePosts.unshift(livePost);
    postFeed.insertBefore(livePost.element, postFeed.firstChild);
  } else {
    livePosts.push(livePost);
    postFeed.appendChild(livePost.element);
  }
  if (post.id) {
    usedDemoPostIds.add(post.id);
  }
  updateAllReplyThreadLines();
  updateEmptyState();
  return livePost;
}

const generatedPostIdeas = [
  {
    topic: "hiking",
    imageTag: "hiking,forest,trail",
    authorId: "maya-trails",
    messages: [
      "Found another quiet trail to explore.",
      "A little fresh air was exactly what I needed.",
      "Took the scenic route through the trees."
    ],
    comments: [
      "This trail looks like a lovely escape.",
      "How long did you spend out there?",
      "I would love to wander through these trees.",
      "The quiet paths are always worth finding."
    ]
  },
  {
    topic: "camping",
    imageTag: "camping,tent,forest",
    authorId: "casey-roams",
    messages: [
      "Another night away from the city lights.",
      "A slow camping morning with nowhere to be.",
      "Packed up after one more quiet night outdoors."
    ],
    comments: [
      "That campsite looks so relaxing.",
      "Did you stay out there all weekend?",
      "I could use a night under the stars.",
      "Camping mornings always feel a little slower."
    ]
  },
  {
    topic: "fishing,lake",
    imageTag: "fishing,lake",
    authorId: "river-and-rock",
    messages: [
      "A few peaceful hours by the water.",
      "Went fishing before the wind picked up.",
      "The best plans are a quiet spot and a fishing rod."
    ],
    comments: [
      "That looks like a perfect place to cast a line.",
      "Did anything bite this time?",
      "I could sit by the water for hours.",
      "A quiet fishing day sounds pretty great."
    ]
  },
  {
    topic: "sunset,coast",
    imageTag: "sunset,coast,beach",
    authorId: "sophie-outdoors",
    messages: [
      "Stayed outside until the last bit of sunlight.",
      "The sunset made the walk back worth it.",
      "Found a new favorite place to watch the sky change."
    ],
    comments: [
      "The colors in the sky are wonderful.",
      "Did you make it there before sunset?",
      "I would have stayed until it got dark.",
      "Evenings like this make the whole week better."
    ]
  },
  {
    topic: "roadtrip,countryside",
    imageTag: "roadtrip,countryside",
    authorId: "alex-wanders",
    messages: [
      "Took a turn just to see where the road went.",
      "A quiet drive through a part of town I had never seen.",
      "No plans today, just a full tank and the open road."
    ],
    comments: [
      "The best trips start with a random turn.",
      "Where did this road take you?",
      "I love a drive with no strict schedule.",
      "This looks like a route worth saving."
    ]
  },
  {
    topic: "friends,celebration",
    imageTag: "friends,celebration,party",
    authorId: "jordan-frames",
    messages: [
      "A little get-together that turned into a great night.",
      "Good food and familiar faces made the evening.",
      "Glad we all found a night to catch up."
    ],
    comments: [
      "This looks like such a fun evening.",
      "Who brought the snacks?",
      "Catching up with friends is the best.",
      "I hope you all stayed late and talked."
    ]
  }
];

function createGeneratedPost() {
  generatedPostCount += 1;
  const idea = generatedPostIdeas[(generatedPostCount - 1) % generatedPostIdeas.length];
  const user = fakeUsers.find((fakeUser) => fakeUser.id === idea.authorId);
  if (!user) {
    throw new Error(`Could not find the generated post author "${idea.authorId}".`);
  }

  const message = idea.messages[
    Math.floor(Math.random() * idea.messages.length)
  ];
  return {
    id: `generated-post-${generatedPostCount}`,
    message,
    authorId: idea.authorId,
    comments: idea.comments,
    images: [
      {
        url: `https://loremflickr.com/1200/900/${idea.imageTag}?lock=${generatedPostCount + 1000}`,
        alt: `A new ${idea.topic} scene`
      }
    ]
  };
}

function startNewFeed() {
  const currentPostIds = new Set(livePosts.map((post) => post.id).filter(Boolean));
  let candidates = allDemoPosts.filter((post) => !currentPostIds.has(post.id));
  if (candidates.length < demoPosts.length) {
    candidates = allDemoPosts;
  }
  const newPosts = shufflePosts(candidates).slice(0, demoPosts.length);

  livePosts.forEach((post) => post.cleanup());
  livePosts.length = 0;
  liveComments.length = 0;
  usedCommentTexts.clear();
  usedDemoPostIds.clear();
  postFeed.replaceChildren();
  profilePostFeed.replaceChildren();
  activeProfile = null;
  profileView.hidden = true;
  feedView.hidden = false;
  backToFeedButton.hidden = true;
  refreshClickCount = 0;
  generatedPostCount = 0;
  postForm.reset();
  selectedImageCount.textContent = "";
  clearPostError();

  for (const post of newPosts) {
    addDemoPost(post);
  }
  feedStatus.textContent = "Fresh feed started. A new post appears every two refreshes.";
}

for (const post of shufflePosts(allDemoPosts.slice(0, demoPosts.length))) {
  addDemoPost(post);
}

refreshFeedButton.addEventListener("click", () => {
  refreshClickCount += 1;
  if (refreshClickCount % 2 !== 0) {
    feedStatus.textContent = "One more refresh will add a new post. Your existing posts will stay.";
    return;
  }

  const nextPost = allDemoPosts.find((post) => !usedDemoPostIds.has(post.id))
    || createGeneratedPost();
  const addedPost = addDemoPost(nextPost, true, 3);
  feedStatus.textContent = `Added a new post from ${addedPost.user.username}. Your existing posts are still here.`;
});

restartFeedButton.addEventListener("click", startNewFeed);

function scheduleSimulatedLikes() {
  const nextLikeDelay = 30000 + Math.random() * 150000;

  window.setTimeout(() => {
    if (livePosts.length > 0) {
      const randomPost = livePosts[Math.floor(Math.random() * livePosts.length)];
      const numberOfLikes = Math.random() < 0.75 ? 1 : 2;
      randomPost.addLikes(numberOfLikes);
    }

    scheduleSimulatedLikes();
  }, nextLikeDelay);
}

scheduleSimulatedLikes();

window.setInterval(() => {
  for (let index = liveComments.length - 1; index >= 0; index -= 1) {
    if (!liveComments[index].element.isConnected) {
      liveComments.splice(index, 1);
    }
  }

  if (liveComments.length > 0) {
    const randomComment = liveComments[Math.floor(Math.random() * liveComments.length)];
    randomComment.addLikes(1);
  }
}, 240000);

function clearPostError() {
  postError.textContent = "";
  postError.hidden = true;
}

postText.addEventListener("input", clearPostError);
postImage.addEventListener("change", () => {
  const imageCount = postImage.files ? postImage.files.length : 0;
  selectedImageCount.textContent = imageCount === 1
    ? "1 photo selected"
    : imageCount > 1
      ? `${imageCount} photos selected`
      : "";
  clearPostError();
});

postForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = postText.value.trim();
  const imageFiles = postImage.files ? Array.from(postImage.files) : [];

  if (message === "" && imageFiles.length === 0) {
    postError.textContent = "Write a post or choose an image to share.";
    postError.hidden = false;
    postText.focus();
    return;
  }

  const invalidImage = imageFiles.find((imageFile) => !imageFile.type.startsWith("image/"));
  if (invalidImage) {
    postError.textContent = "Please choose a valid image file.";
    postError.hidden = false;
    postImage.focus();
    return;
  }

  const uploadedImages = imageFiles.map((imageFile) => ({
    url: URL.createObjectURL(imageFile),
    alt: "Image uploaded with this post"
  }));

  const livePost = createPostCard({
    message,
    images: uploadedImages,
    user: currentUser,
    initialLikes: 0,
    isOwnPost: true,
    revokeImageUrls: uploadedImages.length > 0
  });
  livePosts.unshift(livePost);
  postFeed.insertBefore(livePost.element, postFeed.firstChild);
  updateEmptyState();
  postText.value = "";
  postImage.value = "";
  selectedImageCount.textContent = "";
  clearPostError();
});