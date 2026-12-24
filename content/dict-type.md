# 자료형과 클래스 사전
> Unity와 C#이 제공하는 클래스와 자료형.

## 스크립트

### MonoBehaviour {\bMonoBehaviour\b}
게임오브젝트에 붙일 수 있는 스크립트의 기본 클래스. [MonoBehaviour 페이지](monobehaviour.html)에서 자세히 설명한다.

- **쓰는 곳**: 클래스 이름 뒤. `: MonoBehaviour`로 적는다.
- 없으면 게임오브젝트에 붙일 수 없고 `Start`와 `Update`도 실행되지 않는다. 대신 다른 스크립트에서 `new`로 만들어 쓴다.

```csharp file
using UnityEngine;

public class MonoWord : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("자동으로 실행됨");
    }
}
```

### SerializeField {\[SerializeField\b}
변수를 Inspector 창에 표시한다. 변수 앞에 `[SerializeField]`로 적는다. [Inspector 연결](inspector.html)

- **쓰는 곳**: 조절할 값이나 연결할 게임오브젝트를 담는 변수 앞
- 변수는 `private`로 두면서 Inspector에서만 바꿀 수 있게 한다.
- 없으면 Inspector에 항목이 나타나지 않는다.

```csharp file
using UnityEngine;

public class SerializeWord : MonoBehaviour
{
    [SerializeField] private float speed = 3f;     // Inspector에서 숫자 입력
    [SerializeField] private GameObject target;    // Inspector에서 게임오브젝트 연결
}
```

### ScriptableObject {\bScriptableObject\b}
게임오브젝트에 붙이지 않고 파일로 저장하는 데이터의 기본 클래스.

### MenuItem {\[MenuItem\(}
Unity 위쪽 메뉴에 항목을 추가하는 설정. `Editor` 폴더의 스크립트에서만 쓴다.

```csharp file
using UnityEditor;
using UnityEngine;

public class MenuWord
{
    [MenuItem("Tools/Print")]
    private static void Print()
    {
        Debug.Log("메뉴 실행");
    }
}
```

## 게임오브젝트와 컴포넌트

### GameObject {\bGameObject\b(?!\.)}
Hierarchy에 있는 게임오브젝트를 담는 자료형. 프리팹을 담을 때도 쓴다.

- **쓰는 곳**: 생성할 프리팹, 켜고 끌 게임오브젝트를 변수에 담을 때

```csharp
GameObject player = GameObject.FindWithTag("Player");
Debug.Log(player.transform.position);
```

### Transform {\bTransform\b}
게임오브젝트의 위치, 회전, 크기를 담당하는 컴포넌트.

- **쓰는 곳**: 따라갈 대상의 위치가 필요할 때

```csharp
Transform target = GameObject.FindWithTag("Player").transform;
Debug.Log(target.position);
```

### SpriteRenderer {\bSpriteRenderer\b}
2D 그림을 화면에 표시하는 컴포넌트.

- **쓰는 곳**: 색을 바꿀 때

```csharp
SpriteRenderer spriteRenderer = GetComponent<SpriteRenderer>();
spriteRenderer.color = Color.red;
```

### Camera {\bCamera\b(?!\.)}
화면을 비추는 카메라 컴포넌트.

### Animator {\bAnimator\b(?!\.)}
애니메이션을 재생하고 바꾸는 컴포넌트.

### AudioSource {\bAudioSource\b}
소리를 재생하는 컴포넌트.

### ParticleSystem {\bParticleSystem\b}
불꽃, 먼지 같은 효과를 만드는 컴포넌트.

### Tilemap {\bTilemap\b}
타일을 깔아 만든 맵. `using UnityEngine.Tilemaps;`가 필요하다.

```csharp file
using UnityEngine;
using UnityEngine.Tilemaps;

public class TilemapWord : MonoBehaviour
{
    [SerializeField] private Tilemap ground;

    private void Start()
    {
        ground.SetTile(new Vector3Int(0, 0, 0), null);   // (0, 0) 칸을 비운다
    }
}
```

### TileBase {\bTileBase\b}
타일맵에 놓는 타일 하나. Project 창의 타일 파일을 연결한다.

### Component {\bComponent\b}
모든 컴포넌트의 바탕이 되는 클래스. `where T : Component`처럼 컴포넌트만 받게 할 때 쓴다.

## 2D 물리

### Rigidbody2D {\bRigidbody2D\b}
2D 게임오브젝트에 중력, 속도 같은 물리 효과를 주는 컴포넌트.

- **쓰는 곳**: 플레이어처럼 물리로 움직이는 게임오브젝트
- 게임오브젝트에 Rigidbody 2D가 붙어 있어야 가져올 수 있다.

```csharp
Rigidbody2D body = GetComponent<Rigidbody2D>();
body.MovePosition(new Vector2(1f, 0f));
```

### Collider2D {\bCollider2D\b}
2D 게임오브젝트의 충돌 범위. 트리거 함수에서는 **닿은 상대**의 정보로 들어온다.

```csharp file
using UnityEngine;

public class ColliderWord : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        Debug.Log(other.gameObject.name);   // 닿은 상대의 이름
    }
}
```

### Collision2D {\bCollision2D\b}
일반 충돌의 정보. 부딪힌 상대는 `collision.gameObject`로 확인한다.

```csharp file
using UnityEngine;

public class CollisionWord : MonoBehaviour
{
    private void OnCollisionEnter2D(Collision2D collision)
    {
        Debug.Log(collision.gameObject.name);   // 부딪힌 상대의 이름
    }
}
```

## 3D 물리

### Rigidbody {\bRigidbody\b}
3D 물리를 적용하는 컴포넌트. 2D는 `Rigidbody2D`다. 둘을 섞으면 충돌하지 않는다.

```csharp given Rigidbody:body
body.AddForce(Vector3.up * 5f, ForceMode.Impulse);
```

### ForceMode {\bForceMode\.(Impulse|Force)\b}
3D에서 힘을 주는 방식. 2D의 `ForceMode2D`와 같다.

```csharp given Rigidbody:body
body.AddForce(Vector3.forward, ForceMode.Force);
```

### Collider, Collision {\b(Collider|Collision)\b}
3D의 충돌 범위와 충돌 정보. 2D는 `Collider2D`, `Collision2D`다.

```csharp
Collider range = GetComponent<Collider>();
```

### RaycastHit {\bRaycastHit\b}
3D `Raycast`의 결과를 담는다.

```csharp
RaycastHit hit;
Physics.Raycast(transform.position, transform.forward, out hit);
```

## 위치, 색, 파일

### Vector2 {\bVector2\b(?!\.)}
가로(x)와 세로(y) 숫자 한 쌍. 2D의 위치나 방향에 쓴다.

```csharp
Vector2 direction = new Vector2(1f, 0f);   // 오른쪽
```

### Vector3 {\bVector3\b(?!\.)}
가로(x), 세로(y), 깊이(z) 숫자 세 개. 게임오브젝트의 위치는 2D 게임에서도 Vector3다. 이때 z는 보통 0으로 둔다.

```csharp
Vector3 position = new Vector3(3f, 2f, 0f);
transform.position = position;
```

### Vector3Int {\bVector3Int\b}
정수로 된 x, y, z 값. 타일맵의 칸 위치에 쓴다.

```csharp
Vector3Int cell = new Vector3Int(2, 1, 0);
```

### Quaternion {\bQuaternion\b(?!\.)}
회전값을 담는 자료형. 값을 직접 고치지 않고 `Quaternion.Euler`로 만든다.

```csharp
Quaternion turned = Quaternion.Euler(0f, 0f, 45f);
```

### Mathf {\bMathf\b(?!\.)}
숫자 계산 함수를 모아 둔 클래스. `new` 없이 `Mathf.함수이름( )`으로 쓴다.

```csharp
int hp = Mathf.Clamp(120, 0, 100);   // 100
```

### Color {\bColor\b(?!\.)}
색을 담는 자료형. `new Color(빨강, 초록, 파랑)`에 0부터 1까지의 숫자를 넣어 직접 만들 수도 있다.

```csharp
Color orange = new Color(1f, 0.5f, 0f);
```

### Sprite {\bSprite\b}
2D 그림을 담는 자료형.

### AudioClip {\bAudioClip\b}
소리 파일을 담는 자료형.

### Vector2Int {\bVector2Int(\.(up|down|left|right|zero|one))?\b}
정수 `x`, `y`를 묶은 값. 격자의 칸 위치에 쓴다. `Vector2Int.right`는 (1, 0)이다.

### TextAsset {\bTextAsset\b}
프로젝트에 넣은 글 파일(txt, csv, json). `.text`로 내용을 읽는다.

## 입력과 UI

### Keyboard {\bKeyboard\b(?!\.)}
키보드를 나타내는 자료형.

- **쓰는 곳**: `Keyboard.current`를 변수에 담아 짧게 쓸 때

```csharp
Keyboard keyboard = Keyboard.current;

if (keyboard.dKey.isPressed)
{
    Debug.Log("오른쪽");
}
```

### TMP_Text {\bTMP_Text\b}
화면에 글자를 표시하는 컴포넌트.

- **쓰는 곳**: 점수, 체력, 게임 오버 문구
- 파일 맨 위에 `using TMPro;`가 필요하다.

```csharp file
using UnityEngine;
using TMPro;

public class ScoreWord : MonoBehaviour
{
    [SerializeField] private TMP_Text scoreText;

    private void Start()
    {
        scoreText.text = "Score 0";
    }
}
```

### Image {\bImage\b}
UI에 그림을 표시한다. 체력바처럼 일부만 채워 보일 수도 있다. `using UnityEngine.UI;`가 필요하다.

```csharp file
using UnityEngine;
using UnityEngine.UI;

public class ImageWord : MonoBehaviour
{
    [SerializeField] private Image bar;

    private void Start()
    {
        bar.color = Color.red;
    }
}
```

### IPointerClickHandler {\bIPointerClickHandler\b}
UI를 눌렀을 때 `OnPointerClick`이 자동으로 실행되게 한다. 클래스 이름 뒤에 쉼표로 이어 적는다.

이름이 `I`로 시작하는 것은 **인터페이스**다. "이 함수를 반드시 만들겠다"는 약속이며, 약속한 함수를 만들지 않으면 오류 `CS0535`가 난다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class ClickWord : MonoBehaviour, IPointerClickHandler
{
    public void OnPointerClick(PointerEventData eventData)
    {
        Debug.Log("눌림");
    }
}
```

### PointerEventData {\bPointerEventData\b}
누르거나 끈 위치 같은 정보. `using UnityEngine.EventSystems;`가 필요하다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class PointerWord : MonoBehaviour, IPointerClickHandler
{
    public void OnPointerClick(PointerEventData eventData)
    {
        Debug.Log(eventData.position);   // 누른 화면 위치
    }
}
```

## 이벤트와 코루틴

### UnityEvent {\bUnityEvent\b}
Inspector에서 실행할 함수를 연결할 수 있는 자료형. `using UnityEngine.Events;`가 필요하다.

```csharp file
using UnityEngine;
using UnityEngine.Events;

public class UnityEventWord : MonoBehaviour
{
    [SerializeField] private UnityEvent onStart;

    private void Start()
    {
        onStart.Invoke();
    }
}
```

### Action {\bAction\b}
함수를 담는 자료형. `Action<string>`은 글자 하나를 받는 함수를 담는다. `using System;`이 필요하다.

### IEnumerator {\bIEnumerator\b}
코루틴 함수의 결과 자료형. `void` 자리에 적으면 함수 중간에 기다릴 수 있다. `using System.Collections;`가 필요하다.

```csharp file
using System.Collections;
using UnityEngine;

public class CoroutineWord : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(Countdown());
    }

    private IEnumerator Countdown()
    {
        for (int i = 3; i > 0; i--)
        {
            Debug.Log(i);
            yield return new WaitForSeconds(1f);
        }
        Debug.Log("시작");
    }
}
```

### AsyncOperation {\bAsyncOperation\b}
장면 불러오기처럼 시간이 걸리는 일의 진행 상태.

## 묶음

### List {\bList<}
개수를 바꿀 수 있는 묶음. `< >` 안에 담을 자료형을 적는다. [배열과 리스트](list.html)

```csharp
List<string> items = new List<string>();
items.Add("열쇠");
Debug.Log(items.Count);   // 1
```

### Dictionary {\bDictionary<}
이름표(키)로 값을 찾는 묶음. `using System.Collections.Generic;`이 필요하다.

- `< >` 안에는 키의 자료형, 값의 자료형을 순서대로 적는다.
- 없는 키를 꺼내면 실행 중에 오류가 난다.

```csharp
Dictionary<string, int> prices = new Dictionary<string, int>();
prices["포션"] = 50;
Debug.Log(prices["포션"]);   // 50
```

### HashSet {\bHashSet<}
중복 없이 담고, 들어 있는지 아주 빨리 확인하는 묶음. 순서는 없다.

- **비교**: 개수가 많고 `Contains`를 자주 쓰면 `List`보다 낫다.

```csharp
HashSet<string> found = new HashSet<string>();
found.Add("열쇠");
Debug.Log(found.Contains("열쇠"));   // True
```

### Queue {\bQueue<}
먼저 넣은 것을 먼저 꺼내는 묶음.

### Stack {\bStack<}
나중에 넣은 것을 먼저 꺼내는 묶음.

### LinkedList {\bLinkedList(Node)?<|\.(AddFirst|AddLast|RemoveFirst|RemoveLast)\(|\.(First|Last)\.Value\b}
앞뒤로 이어진 목록. 칸 하나(`LinkedListNode`)를 알고 있으면 가운데서도 바로 빼고 끝에 붙인다.

```csharp
LinkedList<int> recent = new LinkedList<int>();
LinkedListNode<int> node = recent.AddLast(7);
recent.AddLast(3);
recent.Remove(node);
Debug.Log(recent.First.Value);   // 3
```

## C#이 제공하는 것

### StringBuilder {\bStringBuilder\b}
글자를 많이 이어 붙일 때 쓰는 자료형. `using System.Text;`가 필요하다.

- **비교**: 두세 번 붙일 때는 `+`나 `$""`가 읽기 쉽다.

```csharp file
using System.Text;
using UnityEngine;

public class BuilderWord : MonoBehaviour
{
    private void Start()
    {
        StringBuilder text = new StringBuilder();
        text.Append("점수 ").Append(100);
        Debug.Log(text.ToString());
    }
}
```

### DateTime.Now {\bDateTime\.Now\b}
현재 날짜와 시각. `using System;`이 필요하다.

```csharp file
using System;
using UnityEngine;

public class DateWord : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(DateTime.Now);   // 현재 날짜와 시각
    }
}
```

### StreamWriter {\bStreamWriter\b}
파일에 글자를 여러 줄 쓴다. 다 쓰면 닫아야 하므로 `using (...)`과 함께 쓴다.

```csharp file
using System.IO;
using UnityEngine;

public class WriterWord : MonoBehaviour
{
    private void Start()
    {
        string path = Path.Combine(Application.persistentDataPath, "log.txt");

        using (StreamWriter writer = new StreamWriter(path))
        {
            writer.WriteLine("첫째 줄");
            writer.WriteLine("둘째 줄");
        }
    }
}
```

### Exception {\bException\b}
실행 중에 생긴 오류의 정보. `using System;`이 필요하다.

### Func {\bFunc<}
결과가 있는 함수를 담는 자료형. `< >`의 맨 뒤가 결과의 자료형이다. [18일: Func](fn-18.html)

### ObjectPool {\bObjectPool\b}
Unity가 제공하는 오브젝트 풀. 만들기, 꺼낼 때, 돌려받을 때, 없앨 때 할 일을 함수로 넘긴다.
