# 게임 UI 사전
> 버튼, 슬라이더, 드래그, 투명도처럼 게임 화면 UI에 쓰는 이름.

## 입력을 받는 UI

### Button {\bButton\b}
누를 수 있는 UI 버튼. `UnityEngine.UI`에 있다.

### Slider {\bSlider\b}
끌어서 값을 정하는 막대. 소리 크기 조절에 쓴다.

### Toggle {\bToggle\b(?!\()}
켜고 끄는 선택 상자.

### TMP_InputField {\bTMP_InputField\b}
글자를 입력받는 칸.

### onClick.RemoveListener, RemoveAllListeners {\.onClick\.Remove(All)?Listeners?\(}
버튼에 연결한 함수를 뺀다. `RemoveAllListeners`는 코드로 연결한 것을 모두 뺀다.

### maxVisibleCharacters {\.maxVisibleCharacters\b}
화면에 보일 글자 수. 글자가 한 자씩 나오는 연출에 쓴다.

### onClick.AddListener {\.onClick\.AddListener\(}
버튼을 누르면 실행할 함수를 정한다. 함수 이름만 넣고 `( )`는 붙이지 않는다.

### onValueChanged {\.onValueChanged\.AddListener\(}
값이 바뀔 때 실행할 함수를 정한다. 바뀐 값을 함수에 전달한다.

### onEndEdit {\.onEndEdit\.AddListener\(}
글자 입력을 마쳤을 때 실행할 함수를 정한다.

### value {\.value\b}
슬라이더의 현재 값. 0부터 1 사이를 가장 많이 쓴다.

### SetValueWithoutNotify {\.SetValueWithoutNotify\(}
`onValueChanged`를 실행하지 않고 값만 바꾼다.

### interactable {\.interactable\b}
누를 수 있는지 정한다. `false`면 흐려지고 눌리지 않는다.

### SetIsOnWithoutNotify {\bSetIsOnWithoutNotify\b}
`Toggle`의 켜짐을 바꾸되 `onValueChanged`는 실행하지 않는다. 저장된 설정을 처음 보여 줄 때 쓴다.

## 배치

### Canvas {\bCanvas\b}
모든 UI를 담는 컴포넌트.

### RectTransform {\bRectTransform\b}
UI의 위치와 크기를 담당한다. 일반 게임오브젝트의 Transform에 해당한다.

### anchoredPosition {\.anchoredPosition\b}
기준 위치(Anchor)에서 떨어진 거리. UI를 옮길 때 `position` 대신 쓴다.

### anchorMin, anchorMax {\.anchor(Min|Max)\b}
부모의 어느 범위를 기준으로 할지 0부터 1까지의 비율로 정한다.

### offsetMin, offsetMax {\.offset(Min|Max)\b}
기준 범위에서 안팎으로 띄울 간격.

### scaleFactor {\.scaleFactor\b}
Canvas가 화면에 맞춰 커지거나 작아진 배율.

### Screen.safeArea {\bScreen\.safeArea\b}
휴대폰의 카메라 구멍과 홈 막대에 가리지 않는 범위.

### Screen.width, Screen.height {\bScreen\.(width|height)\b}
화면의 가로, 세로 픽셀 수.

### Rect {\bRect\b}
위치와 크기를 함께 담는 네모 범위.

### xMin, xMax, yMin, yMax {\.[xy]M(in|ax)\b}
네모 범위의 왼쪽, 오른쪽, 아래, 위 끝.

### width, height {(?<!Screen)\.(width|height)\b}
네모 범위의 가로, 세로 크기.

### center {\.center\b}
네모 범위의 가운데 위치.

### SetAsLastSibling {\.SetAsLastSibling\(}
같은 부모 안에서 맨 마지막으로 옮긴다. UI에서는 맨 앞에 보인다.

## 투명도와 색

### CanvasGroup {\bCanvasGroup\b}
자식 UI 전체의 투명도와 입력을 한 번에 조절하는 컴포넌트.

### alpha {\.alpha\b}
투명도. 0은 투명, 1은 완전히 보인다.

### blocksRaycasts {\.blocksRaycasts\b}
뒤에 있는 UI의 클릭을 막을지 정한다.

### Gradient {\bGradient\b}
색이 변하는 띠. Inspector에서 색을 정한다.

### Evaluate {\.Evaluate\(}
0부터 1 사이의 위치에 해당하는 색을 꺼낸다.

## 누르기와 끌기

### IPointerDownHandler {\bIPointerDownHandler\b}
누른 순간 `OnPointerDown`이 실행되게 한다.

### IPointerUpHandler {\bIPointerUpHandler\b}
뗀 순간 `OnPointerUp`이 실행되게 한다.

### IBeginDragHandler {\bIBeginDragHandler\b}
끌기 시작할 때 `OnBeginDrag`가 실행되게 한다.

### IDragHandler {\bIDragHandler\b}
끄는 동안 `OnDrag`가 실행되게 한다. 이것이 없으면 시작과 끝 신호도 오지 않는다.

### IEndDragHandler {\bIEndDragHandler\b}
끌기가 끝났을 때 `OnEndDrag`가 실행되게 한다.

### IDropHandler {\bIDropHandler\b}
끌던 것을 이 UI 위에 놓았을 때 `OnDrop`이 실행되게 한다.

### delta {\.delta\b}
이전 프레임부터 손가락이나 마우스가 움직인 거리(픽셀).

### pointerDrag {\.pointerDrag\b}
지금 끌고 있는 게임오브젝트.

### pressEventCamera {\.pressEventCamera\b}
누른 UI를 비추는 카메라. 위치를 바꿀 때 함께 넣는다.

### ScreenPointToLocalPointInRectangle {\bRectTransformUtility\.ScreenPointToLocalPointInRectangle\(}
화면 위치를 UI 안쪽 위치로 바꾼다. 성공하면 참을 돌려주고 결과를 `out` 변수에 담는다.

### pointerId {\bpointerId\b}
누른 손가락의 번호. 여러 손가락을 구분할 때 쓴다.

## 직접 그리기

### MaskableGraphic {\bMaskableGraphic\b}
모양을 직접 그리는 UI의 기본 클래스.

### OnPopulateMesh {\bOnPopulateMesh\b}
UI의 모양을 만들어야 할 때 Unity가 실행한다.

### VertexHelper {\bVertexHelper\b}
점과 삼각형을 추가해 모양을 만드는 도구.

### AddVert {\.AddVert\(}
점을 하나 추가한다. 위치, 색, 그림 위치를 넣는다.

### AddTriangle {\.AddTriangle\(}
추가한 점 세 개를 번호로 골라 삼각형을 만든다.

### SetVerticesDirty {\bSetVerticesDirty\(}
모양이 바뀌었으니 다시 그리도록 요청한다.

### GetPixelAdjustedRect {\bGetPixelAdjustedRect\(}
이 UI가 차지하는 네모 범위를 구한다.

### color (UI) {(?<![.\w])color\b(?=,)}
이 UI의 색. Inspector의 Color 값이다.

## UI Toolkit

### UnityEngine.UIElements {using UnityEngine\.UIElements;}
UI Toolkit 기능이 들어 있는 네임스페이스.

### UIDocument {\bUIDocument\b}
UI Toolkit 화면을 장면에 표시하는 컴포넌트.

### rootVisualElement {\.rootVisualElement\b}
UI Toolkit 화면의 가장 바깥 요소.

### VisualElement {\bVisualElement\b}
UI Toolkit의 모든 요소가 물려받는 기본 자료형.

### Label {\bLabel\b}
UI Toolkit에서 글자를 표시하는 요소.

### Q {\.Q<}
이름으로 UI Toolkit 요소를 찾는다.

### clicked {\.clicked\b}
UI Toolkit 버튼이 눌렸다는 신호. `+=`로 함수를 등록한다.
