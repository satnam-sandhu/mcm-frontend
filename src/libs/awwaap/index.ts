import events from "events";
import $ from "jquery";
import { EWindow } from "../../global";
import "./image-placement.css";
import "./toolbar_style.css";
declare let window: EWindow;

class Awwapp extends events.EventEmitter {
  private static _instance: Awwapp;

  VISIBLE_CLASS = "is--visible";
  HIDDEN_CLASS = "is--hidden";
  SELECTED_CLASS = "is--selected";
  LOADING_CLASS = "is--loading";
  EDITING_CLASS = "is--editing";
  DISABLED_CLASS = "is--disabled";
  OPEN_CLASS = "is--open";
  AWW_COLOR = "#3DC476";
  CANVAS_STARTING_ZOOM_LEVEL = 10;
  ASSETS_PATH = "https://awwapp.com/static/site/app-assets"; // TODO set your path to assets
  MAX_CUSTOM_COLORS = 7;
  DEFAULT_TOOLBAR = {
    select: {
      tools: ["select"],
      currentTool: "select",
    },
    undo: {
      tools: ["undo"],
      currentTool: "undo",
    },
    colors: {
      tools: ["color"],
    },
    draw: {
      tools: ["pencil", "marker", "arrow", "lineArrow", "lineStraight"],
      currentTool: "pencil",
      selected: true,
      size: 2,
    },
    erase: {
      tools: ["eraser", "elementEraser", "eraseArea", "trash"],
      currentTool: "eraser",
      size: 10,
    },
    shape: {
      tools: ["rectangle", "rectangleFilled", "ellipse", "ellipseFilled"],
      currentTool: "rectangle",
      size: 2,
    },
    text: {
      tools: ["text"],
      currentTool: "text",
    },
    postit: {
      tools: ["postit"],
      currentTool: "postit",
    },
    upload: {
      tools: ["image", "presentation", "presentation", "gdrive-upload"],
    },
  };
  COLORS = [
    "#000000",
    "#f7412d",
    "#47b04b",
    "#1194f6",
    "#ffc200",
    "#9d1bb2",
    "#ec1561",
    "#7a5547",
  ];
  SIZES = [2, 4, 6, 9, 15, 25, 40];
  TOOLS = [
    "pencil",
    "eraser",
    "elementEraser",
    "eraseArea",
    "text",
    "image",
    "undo",
    "trash",
    "pan",
    "lineStraight",
    "arrow",
    "lineArrow",
    "rectangle",
    "rectangleFilled",
    "ellipse",
    "ellipseFilled",
    "marker",
    "select",
    "postit",
    "presentation",
  ];
  toolbarPrefix = "aww-toolbar-";
  aww: any;
  boardMenus: any;
  awwContainer: any;
  awwCanvasWrapper: any;
  toolbar: any;
  zoomLevelText: any;
  panButton: any;
  fullscreen: any;
  fullscreenIcon: any;
  redoButton: any;
  pdfExportInProgress = false;
  isInFullscreen = false;
  openedMenu: any;
  loadingCount = 0;

  isChatVisible = false;
  chatWasClosed = false;
  lastTimestampTime: any;

  openedToolboxParentId: any;
  toolsInToolbar = this.DEFAULT_TOOLBAR;
  defaultColors = this.COLORS;
  monthShortNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  sliderPercTick = 90 / (this.SIZES.length - 1); // 15
  movingSlider: any;
  sliderWidth: any;
  sliderStartingPoint: any;
  sliderParentId: any;
  sliderIndex: any;
  sliderText: any;
  newSliderSize: any;

  dotHalfSize = 9;
  colorWheelSize: any;
  colorWheelCanvasCtx: any;
  relativeStartingPoint: any;
  newColorEl: any;
  newColor: any;
  customColors = [];

  private constructor() {
    super();
    this.aww = window.AwwBoard;
  }

  public init(boardId: string) {
    this.aww = new window.AwwBoard("#aww", {
      /* make sure you're using your own key here */
      apiKey: "53889c75-dfc8-4180-9125-39d5e1e22edc",
      autojoin: true,
      boardLink: boardId,
      multiPage: true,
      sendUserPointer: true,
      showUserPointers: true,
    });
    this.congifure();
  }

  private congifure() {
    this.boardMenus = $("#board-menus");
    this.awwContainer = document.querySelector(".aww");
    this.awwCanvasWrapper = $(".aww-canvas-wrapper");
    this.toolbar = this.boardMenus.find("#main-toolbar");
    this.zoomLevelText = this.boardMenus.find("#zoom-level-text");
    this.panButton = this.boardMenus.find("#pan");
    this.fullscreen = this.boardMenus.find("#fullscreen");
    this.fullscreenIcon = this.fullscreen.find("img");
    this.redoButton = this.boardMenus.find("#aww-toolbar-redo");

    this.toolbar.on("click", (e: any) => {
      let clickedElement = $(e.target);

      if (
        clickedElement.children() &&
        clickedElement.children().hasClass("predefined__color")
      ) {
        clickedElement = clickedElement.children();
      }

      if (clickedElement.parent().hasClass("tools__item--button")) {
        e.stopPropagation();
        this.aww.getCurrentUser((user: any) => {
          let parentElement: any = clickedElement.parent().parent();
          let toolId = (parentElement.attr("id") || "").substring(
            this.toolbarPrefix.length
          );
          let toolbox = parentElement.find(".toolbox");

          if (
            toolbox[0] &&
            this.openedToolboxParentId !== toolbox.parent().attr("id")
          ) {
            // open toolbox
            this.closeMenus();
            this.openedToolboxParentId = toolbox.parent().attr("id");
            this.show(toolbox);
            if (toolId === "colors") this.initCustomColors();
            else this.setupSlider(toolbox);
            this.mainToolbarButtonClicked(
              this.toolsInToolbar[toolId].currentTool
            );
          } else {
            // support closing the toolbox if user clicks on toolbar button again
            this.mainToolbarButtonClicked(toolId);
            if (toolId !== "add-color") this.closeMenus();
          }
        });
      } else if ((clickedElement.attr("id") || "").includes("upload-via-url")) {
        let urlField = clickedElement
          .parent()
          .parent()
          .find("#aww-toolbar-url-for-upload");
        let originalSrc: any = urlField.val();
        let fileUrl =
          "https://converter.awwapp.com/api/v2/get_picture/?url=" +
          encodeURIComponent(originalSrc);

        if (fileUrl.match(/\.(jpe?g|png)$/gi)) {
          this.aww.uploadImageFromUrl(fileUrl, function () {});
        } else if (fileUrl.match(/\.(ppt|pdf)$/gi)) {
          this.aww.uploadPresentationFromUrl(fileUrl, function () {});
        } else {
          // TODO Show message that file is not valid
        }

        urlField.val("");
      }
    });

    //Events
    // this.toolbar.on('mousedown', this.penDownHandler);
    // this.toolbar.on('touchstart', this.penDownHandler);
    // this.toolbar.on('mouseup', this.penUpHandler);
    // this.toolbar.on('mouseleave', this.penUpHandler);
    // this.toolbar.on('touchend', this.penUpHandler);
  }

  initCustomColors() {}

  mainToolbarButtonClicked(toolId: any) {
    if (!toolId) return;

    if (toolId.includes("undo")) {
      this.aww.doUndo();
      this.showRedoButton(true);
    } else if (toolId.indexOf("redo") !== -1) {
      this.aww.doRedo();
    } else if (toolId.includes("trash")) {
      this.aww.getCurrentPage((page: any) => this.aww.clearPage(page));
    } else if (toolId.includes("color-")) {
      let colorIndex = parseInt(toolId.substring("color-".length));
      this.changeColor(
        this.defaultColors.concat(this.customColors)[colorIndex]
      );
    } else if (toolId === "image") {
      this.aww.uploadImageFromComputer(
        (image: any) => console.log("Image is fetched from computer..."),
        (opData: any) =>
          console.log("Image is converted to operation...", opData)
      );
    } else if (toolId === "resource") {
      this.aww.getCurrentPage((page: any) => {
        this.aww.drawImage(
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Chrome_icon_%28September_2014%29.svg/1200px-Google_Chrome_icon_%28September_2014%29.svg.png",
          100,
          50,
          100,
          100,
          100,
          page
        );
        this.aww.drawImage(
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Chrome_icon_%28September_2014%29.svg/1200px-Google_Chrome_icon_%28September_2014%29.svg.png",
          200,
          70,
          100,
          100,
          100,
          page
        );
        this.aww.drawImage(
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Chrome_icon_%28September_2014%29.svg/1200px-Google_Chrome_icon_%28September_2014%29.svg.png",
          300,
          90,
          100,
          100,
          100,
          page
        );
        this.aww.drawImage(
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Google_Chrome_icon_%28September_2014%29.svg/1200px-Google_Chrome_icon_%28September_2014%29.svg.png",
          400,
          100,
          100,
          100,
          100,
          page
        );
      });
    } else if (this.TOOLS.includes(toolId)) {
      this.aww.setTool(toolId);
      this.changeTool({ tool: toolId });
    }
  }

  changeColor(color: any) {
    let parent = this.boardMenus.find("#" + this.toolbarPrefix + "colors");
    let colorIndicator = parent.find(".picked__color");
    colorIndicator.css("background", color);
    this.aww.setStrokeColor(color);
  }

  changeTool(data: any) {
    let toolId = data.tool;
    if (data.stateless || toolId === "undo") return;

    if (this.panButton.hasClass(this.SELECTED_CLASS) && toolId !== "pan") {
      this.panButton.removeClass(this.SELECTED_CLASS);
    }

    let parentId;
    let currentlySelectedTool;
    for (let key in this.toolsInToolbar) {
      if (this.toolsInToolbar.hasOwnProperty(key)) {
        let value = this.toolsInToolbar[key];
        if (value.tools.includes(toolId)) parentId = key;

        if (value.selected) {
          currentlySelectedTool = { key, value };
        }
      }
    }

    if (parentId && !parentId.includes("upload")) {
      if (currentlySelectedTool) {
        delete currentlySelectedTool.value.selected;
        let prevSelectedToolParent = this.toolbar
          .find("#" + this.toolbarPrefix + currentlySelectedTool.key)
          .children()
          .first();
        let prevSelectedTool = this.toolbar
          .find(
            "#" + this.toolbarPrefix + currentlySelectedTool.value.currentTool
          )
          .children()
          .first();
        if (prevSelectedTool) prevSelectedTool.removeClass(this.SELECTED_CLASS);
        if (prevSelectedToolParent)
          prevSelectedToolParent.removeClass(this.SELECTED_CLASS);
      }

      this.toolsInToolbar[parentId].currentTool = toolId;
      this.toolsInToolbar[parentId].selected = true;
      let toolParent = this.toolbar
        .find("#" + this.toolbarPrefix + parentId)
        .children()
        .first();
      let thumb = toolParent ? toolParent.find("img").first() : null;
      let selectedTool = this.boardMenus
        .find("#" + this.toolbarPrefix + toolId)
        .children()
        .first();
      if (toolParent) toolParent.addClass(this.SELECTED_CLASS);
      if (selectedTool) selectedTool.addClass(this.SELECTED_CLASS);
      if (thumb)
        thumb.attr("src", this.ASSETS_PATH + "/ict-" + toolId + ".svg");
    }
  }

  showRedoButton(change: any) {
    this.redoButton[change ? "removeClass" : "addClass"](this.HIDDEN_CLASS);
  }

  setupSlider(toolbox: any) {
    let slider = toolbox.find(".slide--dot");
    if (slider) {
      let sliderText = toolbox.find(".tools__bigtool--value");
      let sliderIndex = Math.max(
        0,
        this.SIZES.indexOf(
          this.toolsInToolbar[
            this.openedToolboxParentId.substring(this.toolbarPrefix.length)
          ].size
        )
      );
      slider.css("margin-left", sliderIndex * this.sliderPercTick + "%");
      if (sliderText) sliderText.text(sliderIndex + 1);
    }
  }

  closeMenus() {
    this.closeToolbox();

    if (this.openedMenu) this.unshow(this.openedMenu);
    this.openedMenu = undefined;
  }
  closeToolbox() {
    if (this.openedToolboxParentId) {
      let toolboxParent = this.boardMenus.find(
        "#" + this.openedToolboxParentId
      );
      let toolbox = toolboxParent.find(".toolbox");
      this.unshow(toolbox);

      let colorWheel = this.toolbar.find(".tools__colorwheel");
      if (colorWheel && colorWheel.hasClass(this.VISIBLE_CLASS)) {
        colorWheel.removeClass(this.VISIBLE_CLASS);
        if (this.newColorEl)
          this.newColorEl.parent().removeClass(this.SELECTED_CLASS);
        this.resetSlider();
      }

      this.openedToolboxParentId = undefined;
    }
  }

  penDownHandler(e: any) {
    console.log($(e.target).hasClass("slide--dot"));
    if ($(e.target).hasClass("slide--dot")) {
      this.movingSlider = $(e.target);
      let sliderParent = $(e.target).closest(".tools__item");
      this.sliderParentId = (sliderParent.attr("id") || "").substring(
        this.toolbarPrefix.length
      );
      this.sliderWidth = this.movingSlider.parent().width();
      this.sliderStartingPoint = [
        e.touches ? e.touches[0].clientX : e.clientX,
        e.touches ? e.touches[0].clientY : e.clientY,
      ];
      this.relativeStartingPoint = [
        this.movingSlider.offset().left,
        this.movingSlider.offset().top,
      ];
      if (this.sliderParentId !== "colors") {
        this.sliderText = sliderParent.find(".tools__bigtool--value");
        this.sliderIndex = Math.max(
          0,
          this.SIZES.indexOf(this.toolsInToolbar[this.sliderParentId].size)
        );
      }
      this.toolbar.on("mousemove", this.penMoveHandler);
      this.toolbar.on("touchmove", this.penMoveHandler);
    }
  }

  penMoveHandler(e: any) {
    // if (movingSlider) {
    //     let currentXPos = e.touches ? e.touches[0].clientX : e.clientX;
    //     let dx = currentXPos - sliderStartingPoint[0];
    //     let currentYPos = e.touches ? e.touches[0].clientY : e.clientY;
    //     let dy = currentYPos - sliderStartingPoint[1];
    //     if (sliderParentId === 'colors') {
    //         let margin = limitInsideCircle(relativeStartingPoint[0] + dx, relativeStartingPoint[1] + dy,
    //             colorWheelSize / 2, colorWheelSize / 2, colorWheelSize / 2);
    //         movingSlider.css('margin-left', margin.x + 'px');
    //         movingSlider.css('margin-top', margin.y + 'px');
    //         let x = movingSlider.offset().left - colorWheelCanvas.offset().left;
    //         let y = movingSlider.offset().top - colorWheelCanvas.offset().top;
    //         let imageData = colorWheelCanvasCtx.getImageData(x + dotHalfSize, y + dotHalfSize, 1, 1);
    //         let pixel = imageData.data;
    //         newColor = rgbToHex(pixel[0], pixel[1], pixel[2]);
    //         newColorEl.css('background-color', newColor);
    //     } else {
    //         let sliderTick = Math.floor(dx / (sliderWidth * sliderPercTick / 100));
    //         if (SIZES[sliderTick + sliderIndex]) {
    //             newSliderSize = SIZES[sliderTick + sliderIndex];
    //             movingSlider.css('margin-left', (sliderTick + sliderIndex) * sliderPercTick + '%');
    //             sliderText.text(sliderTick + sliderIndex + 1);
    //         }
    //     }
    // }
  }

  penUpHandler(e: any) {
    // if (sliderParentId === 'colors' && newColor) {
    //     changeColor(newColor);
    //     customColors[customColors.length - 1] = newColor;
    // } else if (movingSlider && newSliderSize) {
    //     toolsInToolbar[sliderParentId].size = newSliderSize;
    //     this.aww.setSize(newSliderSize, sliderParentId);
    //     resetSlider();
    // }
    // this.toolbar.off('mousemove', this.penMoveHandler);
    // this.toolbar.off('touchmove', this.penMoveHandler);
  }

  getAbsPosition(element: any) {
    let rec = element[0].getBoundingClientRect();
    return { top: rec.top + window.scrollY, left: rec.left + window.scrollX };
  }
  limitInsideCircle(x: any, y: any, r: any, cx: any, cy: any) {
    let dist = this.distance(x, y, cx, cy);
    if (dist <= r) {
      return { x: x, y: y };
    } else {
      x = x - cx;
      y = y - cy;
      let radians = Math.atan2(y, x);
      return {
        x: Math.cos(radians) * r + cx - this.dotHalfSize,
        y: Math.sin(radians) * r + cy - this.dotHalfSize,
      };
    }
  }
  distance(x1: any, y1: any, x2: any, y2: any) {
    return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
  }

  resetSlider() {
    this.movingSlider = undefined;
    this.sliderWidth = undefined;
    this.sliderStartingPoint = undefined;
    this.sliderParentId = undefined;
    this.sliderIndex = undefined;
    this.sliderText = undefined;
    this.newSliderSize = undefined;

    this.relativeStartingPoint = undefined;
    this.newColorEl = undefined;
    this.newColor = undefined;
  }

  unshow(element: any) {
    if (element.hasClass(this.VISIBLE_CLASS)) {
      element.removeClass(this.VISIBLE_CLASS);
    }
  }

  hide(element: any) {
    if (!element.hasClass(this.HIDDEN_CLASS)) {
      element.addClass(this.HIDDEN_CLASS);
    }
  }

  unhide(element: any) {
    if (element.hasClass(this.HIDDEN_CLASS)) {
      element.removeClass(this.HIDDEN_CLASS);
    }
  }

  show(element: any) {
    if (!element.hasClass(this.VISIBLE_CLASS)) {
      element.addClass(this.VISIBLE_CLASS);
    }
  }

  public static get Instance() {
    return this._instance || (this._instance = new this());
  }
}
export default Awwapp.Instance;
